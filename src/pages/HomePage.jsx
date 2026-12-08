import React from "react";
import HomeHero from "../components/home/HomeHero.jsx";
import Profile from "../components/home/Profile.jsx";
import PostCard from "../components/home/PostCard.jsx";
import CategoryCard from '../components/home/CategoryCard.jsx';
import { homeCopy, mockArticles, mockCategories } from "../mocks/home.js";
import './HomePage.css';

export default function HomePage({ language }) {
  const copy = homeCopy[language];

  return (
    <>
      <HomeHero language={language} />
      <div className="home-layout">
        <Profile language={language} />
        <main className="home-main" aria-label={copy.mainLabel}>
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
          <section aria-labelledby="categories-title">
            <h2 className="section-title" id="categories-title">
              {copy.categories}
            </h2>
            <div className="categories">
              {mockCategories.map((category) => (
                <CategoryCard key={category.id} category={category} language={language} />
              ))}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
