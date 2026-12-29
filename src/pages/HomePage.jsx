import { useState } from "react";
import { useTranslation } from "react-i18next";
import PostCard from "../components/home/PostCard.jsx";
import Pagination from "../components/home/Pagination.jsx";
import { getArticlesByLanguage } from "../content/articles/articles.js";
import "./HomePage.css";

const POSTS_PER_PAGE = 5;

function PostSection({ id, title, articles, language, children }) {
  return (
    <section aria-labelledby={id}>
      <h2 className="section-title" id={id}>
        {title}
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
      {children}
    </section>
  );
}

export default function HomePage() {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage ?? "en";
  const articles = getArticlesByLanguage(language);
  console.log(articles);
  const featured = articles.filter((article) => article.meta.featured);

  const [page, setPage] = useState(1);
  const totalPage = Math.ceil(articles.length / POSTS_PER_PAGE);
  const currentPage = Math.min(page, Math.max(totalPage, 1));
  const start = (currentPage - 1) * POSTS_PER_PAGE;

  return (
    <>
      <PostSection
        id="pinned-title"
        title={t("home.featured")}
        articles={featured}
        language={language}
      />
      <PostSection
        id="posts-title"
        title={t("home.latest")}
        articles={articles.slice(start, start + POSTS_PER_PAGE)}
        language={language}
      >
        <Pagination
          page={currentPage}
          totalPage={totalPage}
          onChange={setPage}
        />
      </PostSection>
    </>
  );
}
