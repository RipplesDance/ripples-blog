import React from "react";
import "./PostMeta.css";
import { useTranslation } from "react-i18next";

export default function PostMeta({ article }) {
  const category = `${article.frontmatter.category.map((category) => category).join(", ")}`;
  const { t, i18n } = useTranslation();
  return (
    <div className="post-meta">
      <span className="post-meta-item" title="category">
        <img src="/images/icons/lucide/folder.svg" alt={category} />
        <span>{category}</span>
      </span>
      <span className="post-meta-item" title="created in">
        <img
          src="/images/icons/lucide/calendar-days.svg"
          alt={article.meta.date}
        />
        <time dateTime={article.meta.date}>{article.meta.date}</time>
      </span>
      <span className="post-meta-item" title="creationMode">
        <span>{t(`article.${article.frontmatter.creationMode}`)}</span>
      </span>
    </div>
  );
}
