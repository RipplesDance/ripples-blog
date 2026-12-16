import React from "react";
import PostCard from "../components/home/PostCard.jsx";
import { homeCopy, mockArticles, mockCategories } from "../mocks/home.js";
import "./HomePage.css";

export default function HomePage({ language }) {
  const copy = homeCopy[language];

  return (
    <>
      <section aria-labelledby="pinned-title">
        <h2 className="section-title" id="pinned-title">
          {copy.featured}
        </h2>
        <div className="post-list">
          {mockArticles
            .filter((article) => article.featured)
            .map((article, index) => (
              <PostCard
                key={article.id}
                article={article}
                reverse={index % 2 === 1}
                language={language}
              />
            ))}
        </div>
      </section>
      <section aria-labelledby="posts-title">
        <h2 className="section-title" id="posts-title">
          {copy.latest}
        </h2>
        <div className="post-list">
          {mockArticles
            .filter((article) => !article.featured)
            .map((article, index) => (
              <PostCard
                key={article.id}
                article={article}
                reverse={index % 2 === 1}
                language={language}
              />
            ))}
        </div>
      </section>
    </>
  );
}
