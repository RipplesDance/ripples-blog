import React, { useEffect } from "react";
import { Link, useParams } from "react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import PostMeta from "../components/home/PostMeta.jsx";
import { getArticleBySlug } from "../content/articles/articles.js";
import NotFound from "./NotFound.jsx";
import "./ArticlePage.css";

// 提到组件外部，避免每次渲染重建引用导致 DOM 重复挂载
const REMARK_PLUGINS = [remarkGfm];

export default function ArticlePage({ language }) {
  const { slug } = useParams();
  const article = getArticleBySlug(slug, language);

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
    return <NotFound language={language}></NotFound>;
  }

  const { meta, frontmatter, content } = article;
  // need i18n
  return (
    <article className="article-page">
      <Link to="/" className="article-back">
        {`<- back to home`}
      </Link>

      <header className="article-header">
        <PostMeta article={article} language={language} />
        <h1 className="article-title">{frontmatter.title}</h1>
        {frontmatter.description && (
          <p className="article-description">{frontmatter.description}</p>
        )}
        {(meta.author || frontmatter.creationMode) && (
          <div className="article-byline">
            {meta.author && <span>by {meta.author}</span>}
            {frontmatter.creationMode && (
              <span className="article-badge">{frontmatter.creationMode}</span>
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
        {
          <ReactMarkdown remarkPlugins={REMARK_PLUGINS}>
            {content}
          </ReactMarkdown>
        }
      </div>
    </article>
  );
}
