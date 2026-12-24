import React, { useEffect } from "react";
import { Link, useParams } from "react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import PostMeta from "../components/home/PostMeta.jsx";
import { getArticleBySlug } from "../content/articles/articles.js";
import NotFound from "./NotFound.jsx";
import "./ArticlePage.css";
import { useTranslation } from "react-i18next";

const REMARK_PLUGINS = [remarkGfm];

export default function ArticlePage() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.resolvedLanguage ?? "en";
  const { slug } = useParams();
  const article = getArticleBySlug(slug, currentLang);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (article?.frontmatter?.title) {
      document.title = article.frontmatter.title;
    }
  }, [article]);

  if (!article) {
    return <NotFound></NotFound>;
  }
  const declear = {
    "AI generated": "",
  };

  const { meta, frontmatter, content } = article;
  return (
    <article className="article-page">
      <Link to="/" className="article-back">
        {t("notFound.backToHome")}
      </Link>

      <header className="article-header">
        <PostMeta article={article} />
        <h1 className="article-title">{frontmatter.title}</h1>

        <div className="article-byline">
          {meta.author && <span>{t("article.author")}</span>}
          {frontmatter.creationMode && (
            <span className="article-badge">
              {t("article.creationMode", {
                creationMode: t(`article.${frontmatter.creationMode}`),
              })}
            </span>
          )}
        </div>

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
        <ReactMarkdown remarkPlugins={REMARK_PLUGINS}>{content}</ReactMarkdown>
      </div>
    </article>
  );
}
