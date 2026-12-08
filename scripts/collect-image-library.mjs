import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'public/images/library');
const cache = path.join(root, '.cache/image-library');
const target = Number(process.argv.find(arg => arg.startsWith('--limit='))?.split('=')[1] ?? 1000);
const catalogOnly = process.argv.includes('--catalog-only');
const verifyOnly = process.argv.includes('--verify');
const verifySources = process.argv.includes('--verify-sources');
const cc0 = 'https://creativecommons.org/publicdomain/zero/1.0/';
const characterSubject = /actor|courtesan|oiran|prostitute|erotic|shunga|nude|naked|kabuki|battle|warrior|portrait|skeleton|execution|suicide|\bwoman\b|\bwomen\b|\bgirl\b|\blovers\b|\bfighting\b|\bdancers\b/i;
const headers = { 'User-Agent': 'RipplesBlogAssetCollector/1.0', Referer: 'https://www.artic.edu/' };
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
let lastRequest = 0;

// One worker; at least 1.1 seconds between requests, including retries.
async function request(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    await delay(Math.max(0, 1100 - (Date.now() - lastRequest)));
    lastRequest = Date.now();
    try {
      const response = await fetch(url, { headers, signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${url}`);
      return response;
    } catch (error) {
      if (attempt === 2) throw error;
      await delay(2000 * (attempt + 1));
    }
  }
}

function dimensions(bytes) {
  if (bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
  }
  if (bytes[0] !== 255 || bytes[1] !== 216) throw new Error('Not a PNG or JPEG');
  for (let offset = 2; offset + 8 < bytes.length;) {
    if (bytes[offset++] !== 255) continue;
    while (bytes[offset] === 255) offset++;
    const marker = bytes[offset++];
    if (marker === 216 || marker === 217 || marker === 1 || (marker >= 208 && marker <= 215)) continue;
    const length = bytes.readUInt16BE(offset);
    if ([192, 193, 194, 195, 197, 198, 199, 201, 202, 203, 205, 206, 207].includes(marker)) {
      return { width: bytes.readUInt16BE(offset + 5), height: bytes.readUInt16BE(offset + 3) };
    }
    if (length < 2) break;
    offset += length;
  }
  throw new Error('JPEG has no dimensions');
}

function category(art) {
  const text = `${art.title.split(/,?\s*from (?:the )?series/i)[0]} ${(art.subject_titles ?? []).join(' ')}`.toLowerCase();
  if (/snow|rain|storm|shower|mist|fog|moon|night|sunset|dawn|evening|autumn|winter|spring|summer/.test(text)) return 'seasons-weather';
  if (/cherry|blossom|flower|plum|maple|pine|tree|bamboo|bird|crane|sparrow|peacock|duck|warbler|swallow|heron|kingfisher|pheasant|iris|peony|chrysanthemum|wisteria|camellia|rose|lotus|poppy|butterfl/.test(text)) return 'flowers-birds';
  if (/river|lake|sea\b|ocean|wave|waterfall|water|coast|beach|bay\b|harbo[u]?r|ferr[yi]|boat|ship|fish|island|shore|canal|stream|pond|sail|whirlpool/.test(text)) return 'water-coasts';
  if (/mount|fuji|hill|valley|gorge|cliff|pass\b|peak|summit|cave/.test(text)) return 'mountains-valleys';
  if (/bridge|town|city|village|street|temple|shrine|castle|pavilion|pagoda|gate|market|palace|tea house|teahouse|inn\b|station|garden|festival/.test(text)) return 'towns-architecture';
  return 'travel-scenery';
}

function museumCandidate(art, iiifBase) {
  if (!art.is_public_domain || art.place_of_origin !== 'Japan' || !art.image_id || art.date_end > 1900) return null;
  if (!/^(Utagawa Hiroshige(?: II.*)?|Katsushika Hokusai)$/.test(art.artist_title ?? '')) return null;
  if (!['Print', 'Painting', 'Drawing'].includes(art.artwork_type_title)) return null;
  if (characterSubject.test(art.title)) return null;
  const scenic = /tokaido|kisokaido|kiso road|edo|fuji|view|river|sea\b|lake|bay\b|harbo[u]?r|coast|beach|waterfall|mount|hill|bridge|village|shrine|temple|snow|rain|moon|spring|autumn|winter|summer|cherry|blossom|plum|maple|pine|forest|valley|garden|landscape|island|wave|bird|crane|flower|station|province|journey|road|travel|boat|canal|pond|stream|ferr[yi]|fish|kingfisher|sparrow|warbler|swallow|heron|pheasant|iris|peony|chrysanthemum|wisteria|camellia|lotus/i;
  if (!scenic.test(`${art.title} ${(art.subject_titles ?? []).join(' ')}`)) return null;
  const ratio = (art.thumbnail?.width ?? 0) / (art.thumbnail?.height ?? 1);
  if (ratio < 0.6 || ratio > 2.8 || art.thumbnail.width < 1000) return null;
  return {
    id: `aic-${art.id}`, title: art.title, author: art.artist_title, date: art.date_display,
    style: 'traditional-japanese-woodblock', category: `traditional-landscapes/${category(art)}`,
    source: `https://www.artic.edu/artworks/${art.id}`,
    metadataSource: `https://api.artic.edu/api/v1/artworks/${art.id}`,
    downloadUrl: `${iiifBase}/${art.image_id}/full/843,/0/default.jpg`,
    license: 'CC0-1.0', licenseUrl: cc0, licenseEvidence: 'https://www.artic.edu/open-access',
    nonAiEvidence: `Museum-catalogued physical artwork by ${art.artist_title}, dated ${art.date_display}; catalog date_end=${art.date_end}. This is a digitization of the historical print/painting, not a generative-AI illustration.`,
    originalImageId: art.image_id, catalogDateEnd: art.date_end,
    score: (ratio >= 1.15 ? 10 : 0) + (art.artist_title === 'Katsushika Hokusai' ? 3 : 0),
  };
}

async function collectMuseum() {
  const cacheFile = path.join(cache, 'museum-candidates.json');
  try { return JSON.parse(await readFile(cacheFile, 'utf8')).filter(art => !characterSubject.test(art.title)); } catch {}
  const candidates = [];
  const fields = ['id', 'title', 'image_id', 'artist_title', 'date_display', 'date_end', 'is_public_domain', 'place_of_origin', 'artwork_type_title', 'subject_titles', 'thumbnail'];
  const groups = [['Katsushika Hokusai', 1500, 1900], ...[[1600, 1835], [1836, 1845], [1846, 1855], [1856, 1900]].map(([start, end]) => ['Utagawa Hiroshige', start, end])];
  for (const [artist, start, end] of groups) {
    for (let page = 1; ; page++) {
      const url = new URL('https://api.artic.edu/api/v1/artworks/search');
      url.searchParams.set('params', JSON.stringify({
        query: { bool: { filter: [{ term: { is_public_domain: true } }, { exists: { field: 'image_id' } }, { range: { date_end: { gte: start, lte: end } } }], must: [{ match: { artist_title: artist } }] } },
        fields, limit: 100, page,
      }));
      const data = await (await request(url)).json();
      if (!data.data) throw new Error(JSON.stringify(data));
      if (data.pagination.total > 1000) throw new Error('Split museum query into smaller date ranges');
      for (const art of data.data) {
        const candidate = museumCandidate(art, data.config.iiif_url);
        if (candidate) candidates.push(candidate);
      }
      console.log(`Catalog ${artist} ${start}-${end}: page ${page}/${data.pagination.total_pages}`);
      if (page >= data.pagination.total_pages) break;
    }
  }
  const seen = new Set();
  const unique = candidates.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id)).filter(art => {
    const titleKey = `${art.author}|${art.title}`.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (seen.has(titleKey) || seen.has(art.originalImageId)) return false;
    seen.add(titleKey); seen.add(art.originalImageId); return true;
  });
  await writeFile(cacheFile, JSON.stringify(unique, null, 2));
  return unique;
}

function modern(id, title, author, categoryName, url, source, evidence) {
  return { id, title, author, category: categoryName, style: 'modern-illustration', source, downloadUrl: url,
    license: 'CC0-1.0', licenseUrl: cc0, licenseEvidence: source, nonAiEvidence: evidence };
}

const modernCandidates = [
  ...[['bamboo', 'bamboo_3.png'], ['sakura', 'sakura_tree_0.png'], ['temple', 'temple_0.png']].map(([name, file]) => modern(
    `oyasumi-${name}`, `Japanese ink background: ${name}`, 'Oyasumi', 'modern-backgrounds/japanese-ink',
    `https://opengameart.org/sites/default/files/${file}`, 'https://opengameart.org/content/japanese-style-simple-backgrounds',
    'Creator describes drawing the ink-style illustrations personally: "I drew it too." Uploaded 2025-04-14; CC0 stated on the source page.')),
  ...[['lodge', 'elk-skull-lodge_0.jpg', 'nature'], ['overgrowth', 'overgrowth_0.jpg', 'nature'], ['streets', 'streets-of-color_0.jpg', 'urban']].map(([name, file, type]) => modern(
    `eon-cire-${name}`, `Concept study: ${name}`, 'Eon Cire', `modern-backgrounds/${type}`,
    `https://opengameart.org/sites/default/files/${file}`, 'https://opengameart.org/content/concept-art-studies-bundle-1',
    'Uploaded 2019-12-22. Artist explicitly states these are handmade concept-art studies; historical upload and creator statement support non-generative-AI provenance.')),
  ...['01', '08'].map(number => modern(
    `kutejnikov-manga-${number}`, `Manga-style architectural background ${number}`, 'Kutejnikov', 'modern-backgrounds/manga-architecture',
    `https://opengameart.org/sites/default/files/manga_bg_${number}.png`, 'https://opengameart.org/content/manga-style-background',
    'Creator states the scenes are made with Blender Grease Pencil. Human-authored non-AI 3D/toon renders; these are not claimed to be entirely hand-painted.')),
  modern('oksmith-anime-girl', 'Anime girl', 'oksmith / publicdomainq.net', 'anime-girls',
    'https://upload.wikimedia.org/wikipedia/commons/e/e7/Anime_girl_publicdomainq.png',
    'https://commons.wikimedia.org/wiki/File:Anime_girl_publicdomainq.png',
    'Source records creation on 2018-02-15 and upload on 2018-12-03, with Open Clipart provenance and CC0 dedication.'),
];

async function saveManifest(images, failures) {
  const categories = {};
  for (const item of images) categories[item.category] = (categories[item.category] ?? 0) + 1;
  await writeFile(path.join(output, 'manifest.json'), JSON.stringify({
    schemaVersion: 1, target, total: images.length, collectedOn: '2026-12-07',
    selection: 'CC0/public-domain anime or illustrated backgrounds; includes traditional Japanese landscapes expressly accepted by the user. Source provenance, not visual AI detection, is the non-AI evidence.',
    categories, images, failures,
  }, null, 2) + '\n');
}

async function verifyMuseumSources(images) {
  const museumImages = images.filter(item => item.id.startsWith('aic-'));
  const records = [];
  for (let offset = 0; offset < museumImages.length; offset += 100) {
    const batch = museumImages.slice(offset, offset + 100);
    const url = new URL('https://api.artic.edu/api/v1/artworks');
    url.searchParams.set('ids', batch.map(item => item.id.slice(4)).join(','));
    url.searchParams.set('limit', '100');
    url.searchParams.set('fields', 'id,title,artist_title,date_display,date_end,is_public_domain,image_id,place_of_origin,artwork_type_title');
    const response = await (await request(url)).json();
    const byId = new Map((response.data ?? []).map(item => [item.id, item]));
    for (const image of batch) {
      const record = byId.get(Number(image.id.slice(4)));
      if (!record?.is_public_domain || record.image_id !== image.originalImageId || record.place_of_origin !== 'Japan' || record.date_end > 1900) {
        throw new Error(`Museum provenance no longer matches: ${image.id}`);
      }
      records.push(record);
    }
    console.log(`Verified museum sources: ${records.length}/${museumImages.length}`);
  }
  await writeFile(path.join(output, 'museum-provenance.json'), JSON.stringify({
    verifiedOn: '2026-12-07', source: 'https://api.artic.edu/api/v1/artworks',
    licenseEvidence: 'https://www.artic.edu/open-access', records,
  }, null, 2) + '\n');
}

await mkdir(output, { recursive: true });
await mkdir(cache, { recursive: true });
if (verifyOnly || verifySources) {
  const manifest = JSON.parse(await readFile(path.join(output, 'manifest.json'), 'utf8'));
  const hashes = new Set();
  for (const item of manifest.images) {
    const file = path.resolve(root, 'public', item.path.replace(/^\//, ''));
    if (!file.startsWith(output + path.sep)) throw new Error('Image path escapes library');
    const bytes = await readFile(file);
    const hash = createHash('sha256').update(bytes).digest('hex');
    const size = dimensions(bytes);
    if (hash !== item.sha256 || hashes.has(hash) || bytes.length !== item.bytes || size.width !== item.width || size.height !== item.height) throw new Error(`Invalid/duplicate image: ${item.id}`);
    if (item.license !== 'CC0-1.0' || !item.nonAiEvidence || !item.source) throw new Error(`Missing provenance: ${item.id}`);
    hashes.add(hash);
  }
  console.log(JSON.stringify({ verified: hashes.size, categories: manifest.categories, bytes: manifest.images.reduce((sum, item) => sum + item.bytes, 0) }, null, 2));
  if (verifySources) await verifyMuseumSources(manifest.images);
} else {
  const museum = await collectMuseum();
  console.log(`Eligible, metadata-deduplicated museum candidates: ${museum.length}`);
  if (!catalogOnly) {
    let images = [];
    let previous = [];
    try { previous = JSON.parse(await readFile(path.join(output, 'manifest.json'), 'utf8')).images; } catch {}
    for (const item of previous) {
      try {
        const file = path.resolve(root, 'public', item.path.replace(/^\//, ''));
        if (!file.startsWith(output + path.sep)) throw new Error('Image path escapes library');
        const bytes = await readFile(file);
        if (createHash('sha256').update(bytes).digest('hex') === item.sha256) images.push(item);
      } catch {}
    }
    let additional = [];
    try { additional = JSON.parse(await readFile(path.join(root, 'scripts/additional-image-sources.json'), 'utf8')); } catch {}
    const ids = new Set(images.map(item => item.id));
    const hashes = new Set(images.map(item => item.sha256));
    const failures = [];
    for (const candidate of [...modernCandidates, ...additional, ...previous, ...museum]) {
      if (images.length >= target) break;
      if (ids.has(candidate.id)) continue;
      try {
        let bytes;
        if (candidate.cachedSource) {
          const cachedFile = path.resolve(root, candidate.cachedSource);
          if (!cachedFile.startsWith(cache + path.sep)) throw new Error('Cached source escapes asset cache');
          try { bytes = await readFile(cachedFile); }
          catch { throw new Error(`Download and extract the original pack first: ${candidate.source}`); }
        } else {
          const response = await request(candidate.downloadUrl);
          if (!response.headers.get('content-type')?.startsWith('image/')) throw new Error('Response is not an image');
          bytes = Buffer.from(await response.arrayBuffer());
        }
        const size = dimensions(bytes);
        if (Math.min(size.width, size.height) < 300) throw new Error('Image too small');
        const hash = createHash('sha256').update(bytes).digest('hex');
        if (hashes.has(hash)) continue;
        const extension = bytes[0] === 137 ? 'png' : 'jpg';
        const relative = `${candidate.category}/${candidate.id}.${extension}`;
        await mkdir(path.dirname(path.join(output, relative)), { recursive: true });
        await writeFile(path.join(output, relative), bytes);
        const { score, ...metadata } = candidate;
        images.push({ ...metadata, path: `/images/library/${relative}`, ...size, bytes: bytes.length, sha256: hash });
        ids.add(candidate.id); hashes.add(hash);
        if (images.length % 25 === 0 || images.length <= modernCandidates.length) {
          await saveManifest(images, failures);
          console.log(`Downloaded ${images.length}/${target}: ${candidate.id}`);
        }
      } catch (error) {
        failures.push({ id: candidate.id, error: error.message });
        console.log(`Skipped ${candidate.id}: ${error.message}`);
      }
    }
    await saveManifest(images, failures);
    console.log(`Finished: ${images.length}/${target}; ${failures.length} download failures.`);
    if (images.length < target) process.exitCode = 1;
  }
}
