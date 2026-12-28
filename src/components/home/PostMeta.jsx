import React from "react";
import "./PostMeta.css";
import { useTranslation } from "react-i18next";

export default function PostMeta({ article }) {
  const category = `${article.frontmatter.category.map((category) => category).join(", ")}`;
  const { t, i18n } = useTranslation();
  const creationMode = {
    "ai generated": "bot.svg",
    "ai assisted": "wand-sparkles.svg",
    human: "pen-line.svg",
  };
  const series = {
    bug: "bug.svg",
    improvment: "improvment.svg",
    tutorial: "tutorial.svg",
    opinion: "opinion.svg",
  };
  return (
    <div className="post-meta">
      <span className="post-meta-item" title="category">
        <img src="/images/icons/lucide/folder.svg" alt={category} />
        <span>{category}</span>
      </span>
      <span className="post-meta-item" title="series">
        <img
          src={`/images/icons/lucide/${series[article.meta.series.toLowerCase()]}`}
          alt={series[article.meta.series.toLowerCase()]}
        />
        <span>{t(`home.${article.meta.series.toLowerCase()}`)}</span>
      </span>
      <span className="post-meta-item" title="created in">
        <img
          src="/images/icons/lucide/calendar-days.svg"
          alt={article.meta.date}
        />
        <time dateTime={article.meta.date}>{article.meta.date}</time>
      </span>
      <span className="post-meta-item" title="creationMode">
        <img
          src={`/images/icons/lucide/${creationMode[article.frontmatter.creationMode.toLowerCase()]}`}
          alt={article.meta.date}
        />
        <span>{t(`article.${article.frontmatter.creationMode}`)}</span>
      </span>
    </div>
  );
}
