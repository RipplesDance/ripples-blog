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

const getArticlesByLanguage = function (language) {
  console.log(articleFolders);
  const articles = [];
  for (const [key, value] of Object.entries(articleFolders)) {
    const raw = modules[`./${key}/${language}.md`];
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
};
console.log(getArticlesByLanguage("zh-CN"));
export { getArticlesByLanguage };

export function getArticleBySlug(slug, language) {
  return getArticlesByLanguage(language).find(
    (article) => article.slug === slug, // slug is  the folder name
  );
}
