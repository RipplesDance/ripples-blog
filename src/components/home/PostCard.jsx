import React from "react";
import PostMeta from "./PostMeta.jsx";
import "./PostCard.css";

export default function PostCard({ article, reverse, language }) {
  return (
    <article className={`post-card ${reverse ? "reverse" : ""}`}>
      <div className="post-image-frame">
        <img
          className="post-image"
          src={`/images/${article.image}`}
          loading="lazy"
        />
      </div>
      <div className="post-content">
        <PostMeta article={article} language={language} />
        <h3>{article.title[language]}</h3>
        <p>{article.description[language]}</p>
      </div>
    </article>
  );
}
