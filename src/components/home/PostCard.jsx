import React from "react";
import PostMeta from "./PostMeta.jsx";
import "./PostCard.css";
import { Link } from "react-router";

export default function PostCard({ article, reverse, language }) {
  return (
    <article className={`post-card ${reverse ? "reverse" : ""}`}>
      <div className="post-image-frame">
        <Link to={`/posts/${article.slug}`}>
          <img
            className="post-image"
            src={`/images/${article.meta.image}`}
            loading="lazy"
          />
        </Link>
      </div>
      <div className="post-content">
        <PostMeta article={article} language={language} />
        <h3>
          <Link className="title-link" to={`/posts/${article.slug}`}>
            {article.frontmatter.title}
          </Link>
        </h3>
        <p>{article.frontmatter.description}</p>
      </div>
    </article>
  );
}
