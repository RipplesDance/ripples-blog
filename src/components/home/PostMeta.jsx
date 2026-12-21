import React from "react";
import "./PostMeta.css";

export default function PostMeta({ article, language }) {
  const date = new Intl.DateTimeFormat(language === "en" ? "en-GB" : "zh-CN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${article.meta.date}T00:00:00Z`));

  const category = `${article.frontmatter.category.map((category) => category).join(", ")}`;
  // need i18n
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
        <time dateTime={article.meta.date}>{date}</time>
      </span>
    </div>
  );
}
