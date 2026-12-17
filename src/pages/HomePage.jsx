import React from "react";
import PostCard from "../components/home/PostCard.jsx";
import { homeCopy, mockArticles } from "../mocks/home.js";
import "./HomePage.css";
import articleFolders, {
  getArticlesByLanguage,
} from "../content/articles/articles.js";

export default function HomePage({ language }) {
  const copy = homeCopy[language];
  const articles = getArticlesByLanguage(language);
  return (
    <>
      <section aria-labelledby="pinned-title">
        <h2 className="section-title" id="pinned-title">
          {copy.featured}
        </h2>
        <div className="post-list">
          {articles
            .filter((article) => article.meta.featured)
            .map((article, index) => {
              return (
                <PostCard
                  key={article.meta.id}
                  article={article} // json object
                  reverse={index % 2 === 1}
                  language={language}
                ></PostCard>
              );
            })}
        </div>
      </section>
      <section aria-labelledby="posts-title">
        <h2 className="section-title" id="posts-title">
          {copy.latest}
        </h2>
        <div className="post-list">
          {articles.map((article, index) => (
            <PostCard
              key={article.meta.id}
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
