import React from "react";
import PostMeta from "./PostMeta.jsx";
import "./PostCard.css";

export default function PostCard({ article, reverse, language }) {
  return (
    <article className={`post-card ${reverse ? "reverse" : ""}`}>
      <div className="post-image-frame">
        <img
          className="post-image"
          src={`/images/${article.meta.image}`}
          loading="lazy"
        />
      </div>
      <div className="post-content">
        <PostMeta article={article} language={language} />
        <h3>{article.frontmatter.title}</h3>
        <p>{article.frontmatter.description}</p>
      </div>
    </article>
  );
}
