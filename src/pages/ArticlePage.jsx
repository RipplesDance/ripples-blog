import React, { useEffect } from "react";
import { Link, useParams } from "react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import PostMeta from "../components/home/PostMeta.jsx";
import { getArticleBySlug } from "../content/articles/articles.js";
import "./ArticlePage.css";

// 提到组件外部，避免每次渲染重建引用导致 DOM 重复挂载
const REMARK_PLUGINS = [remarkGfm];

const markdownComponents = {
  // 外链自动新标签页打开并防止 window.opener 风险；站内路径走 React Router
  a: ({ node: _node, href = "", children, ...props }) => {
    if (/^https?:\/\//i.test(href)) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
          {children}
        </a>
      );
    }

    if (href.startsWith("/")) {
      return (
        <Link to={href} {...props}>
          {children}
        </Link>
      );
    }

    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  },

  // 图片默认懒加载；正文中直接写 ![说明](/images/xxx.jpg) 或完整 URL
  img: ({ node: _node, alt = "", ...props }) => (
    <img alt={alt} loading="lazy" {...props} />
  ),

  // 给 GFM 表格包一层横向滚动容器，避免移动端撑破页面
  table: ({ node: _node, ...props }) => (
    <div className="article-table-wrap">
      <table {...props} />
    </div>
  ),
};

export default function ArticlePage({ language }) {
  const { slug } = useParams();
  const isEn = language === "en";
  const article = getArticleBySlug(slug, language);

  const labels = isEn
    ? {
        back: "← Back to home",
        notFoundTitle: "Article not found",
        notFoundDesc:
          "This article does not exist or does not have a version in the current language.",
        emptyContent: "No body content yet.",
        authorPrefix: "By",
      }
    : {
        back: "← 返回首页",
        notFoundTitle: "未找到该文章",
        notFoundDesc: "该文章不存在，或暂无当前语言版本。",
        emptyContent: "暂无正文内容。",
        authorPrefix: "作者：",
      };

  // 切换文章时滚动回顶部
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // 同步浏览器标签页标题
  useEffect(() => {
    if (article?.frontmatter?.title) {
      document.title = article.frontmatter.title;
    }
  }, [article]);

  if (!article) {
    return (
      <section className="article-page article-not-found">
        <Link to="/" className="article-back">
          {labels.back}
        </Link>
        <h1>{labels.notFoundTitle}</h1>
        <p>{labels.notFoundDesc}</p>
      </section>
    );
  }

  const { meta, frontmatter, content } = article;

  return (
    <article className="article-page">
      <Link to="/" className="article-back">
        {labels.back}
      </Link>

      <header className="article-header">
        <PostMeta article={article} language={language} />
        <h1 className="article-title">{frontmatter.title}</h1>
        {frontmatter.description && (
          <p className="article-description">{frontmatter.description}</p>
        )}
        {(meta.author || meta.creationMode) && (
          <div className="article-byline">
            {meta.author && (
              <span>
                {labels.authorPrefix} {meta.author}
              </span>
            )}
            {meta.creationMode && (
              <span className="article-badge">{meta.creationMode}</span>
            )}
          </div>
        )}
        {meta.image && (
          <div className="article-cover-frame">
            <img
              className="article-cover"
              src={`/images/${meta.image}`}
              alt={frontmatter.title}
            />
          </div>
        )}
      </header>

      <div className="article-body">
        {content?.trim() ? (
          <ReactMarkdown
            remarkPlugins={REMARK_PLUGINS}
            components={markdownComponents}
          >
            {content}
          </ReactMarkdown>
        ) : (
          <p className="article-empty">{labels.emptyContent}</p>
        )}
      </div>
    </article>
  );
}
