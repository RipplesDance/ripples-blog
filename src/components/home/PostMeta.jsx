import React from "react";
import "./PostMeta.css";

export default function PostMeta({ article, language }) {
  const date = new Intl.DateTimeFormat(language === "en" ? "en-GB" : "zh-CN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${article.date}T00:00:00Z`));

  return (
    <div className="post-meta">
      <span className="post-meta-item">
        <img
          src="/images/icons/lucide/folder.svg"
          alt={article.category[language]}
        />
        <span>{article.category[language]}</span>
      </span>
      <span className="post-meta-item">
        <img src="/images/icons/lucide/calendar-days.svg" alt={article.date} />
        <time dateTime={article.date}>{date}</time>
      </span>
    </div>
  );
}
