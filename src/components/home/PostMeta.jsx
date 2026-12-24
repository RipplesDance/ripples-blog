import React from "react";
import "./PostMeta.css";

export default function PostMeta({ article }) {
  const category = `${article.frontmatter.category.map((category) => category).join(", ")}`;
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
    </div>
  );
}
