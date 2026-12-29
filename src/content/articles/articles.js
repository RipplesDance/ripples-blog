import * as yaml from "js-yaml";

const getArticleFolders = function () {
  const files = import.meta.glob("./*/*.yaml", {
    query: "?raw",
    eager: true,
    import: "default",
  });
  const articleFolders = {};
  for (const [key, value] of Object.entries(files)) {
    try {
      articleFolders[key.split("/").at(-2)] = yaml.load(value);
    } catch (err) {
      console.error(err.message);
    }
  }
  return articleFolders;
};

const articleFolders = getArticleFolders();
export default articleFolders;

const modules = import.meta.glob("./**/*.md", {
  query: "?raw",
  eager: true,
  import: "default",
});

export function parseFrontmatter(raw) {
  // clean
  const clean = raw.replace(/^\uFEFF/, "");
  const match = clean.match(
    /^---\r?\n(?:([\s\S]*?)\r?\n)??---(?:\r?\n|$)([\s\S]*)$/,
  ); // find frontmatter and markdown content
  if (!match) {
    return {
      frontmatter: {},
      content: clean,
    };
  }
  if (match[1]?.trim()) {
    try {
      const parsed = yaml.load(match[1]);
      return {
        frontmatter: parsed,
        content: match[2].trim(),
      };
    } catch (err) {
      console.error(err.message);
      return undefined;
    }
  }
}

export function getArticlesByLanguage(language) {
  const articles = [];
  for (const [key, value] of Object.entries(articleFolders)) {
    const raw = modules[`./${key}/${language.toLowerCase()}.md`];
    if (!raw) {
      continue;
    }
    const { frontmatter, content } = parseFrontmatter(raw);
    if (frontmatter.draft) {
      continue;
    }
    articles.push({
      slug: key,
      meta: value,
      content,
      frontmatter,
    });
  }
  return articles;
}

export function getArticleBySlug(slug, language) {
  return getArticlesByLanguage(language).find(
    (article) => article.slug === slug, // slug is  the folder name
  );
}

export function getTopTags(language, top = -1) {
  const articles = getArticlesByLanguage(language);
  const Tags = {};
  articles.forEach((article) => {
    article.frontmatter.tag.forEach((tag) => {
      Tags[tag] = (Tags[tag] ?? 0) + 1;
    });
  });
  // calculate top N tags
  const topN =
    top <= 0
      ? Object.entries(Tags).sort(([, a], [, b]) => b - a)
      : Object.entries(Tags)
          .sort(([, a], [, b]) => b - a)
          .slice(0, top);
  return topN;
}

export function getArticleStatus(language) {
  const articles = getArticlesByLanguage(language);
  const articleNum = articles.length;
  // number of tags and number of words
  let charNum = 0;
  const set = new Set();
  articles.forEach((article) => {
    charNum += article.content.length;
    article.frontmatter.tag.forEach((tag) => {
      set.add(tag);
    });
  });
  const tagNum = set.size;

  return {
    articleNum,
    tagNum,
    charNum,
  };
}
