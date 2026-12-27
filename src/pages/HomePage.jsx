import React, { useState } from "react";
import PostCard from "../components/home/PostCard.jsx";
import { homeCopy, mockArticles } from "../mocks/home.js";
import { useTranslation } from "react-i18next";
import "./HomePage.css";
import articleFolders, {
  getArticlesByLanguage,
  getArticleStatus,
} from "../content/articles/articles.js";

export default function HomePage({ language }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.resolvedLanguage ?? "en";
  const articles = getArticlesByLanguage(currentLang);

  //pagination
  const contentPerPage = 5;
  const [page, setPage] = useState(1);
  const currentPageContent = articles.slice(
    (page - 1) * contentPerPage,
    page * contentPerPage,
  );
  const totalPage = Math.ceil(articles.length / contentPerPage);
  // calculate pagination and return [page(int or string)];
  const getPageItems = function (current, total) {
    if (total <= 6) {
      const result = ["<"];
      Array.from({ length: total }, (_, i) => result.push(i + 1));
      result.push(">");
      return result;
    }
    // use set for unique
    const pages = new Set([1, total, current - 1, current, current + 1]);
    const sorted = [...pages]
      .filter((p) => p >= 1 && p <= total)
      .sort((a, b) => a - b);

    const items = ["<"];
    for (let i = 0; i < sorted.length; i++) {
      if (i > 0 && sorted[i] - sorted[i - 1] >= 2) {
        items.push("...");
      }
      items.push(sorted[i]);
    }
    items.push(">");
    console.log(items);

    return items;
  };
  // tailwind class
  const container = "flex ";
  const items = getPageItems(page, totalPage);
  const pagination = items.map((item, idx) => {
    if (idx === 0) {
      return (
        <button
          key={"prev"}
          onClick={() =>
            setPage((page) => {
              return Math.max(1, page - 1);
            })
          }
        >
          {item}
        </button>
      );
    } else if (idx === items.length - 1) {
      return (
        <button
          key={"next"}
          onClick={() =>
            setPage((page) => {
              return Math.min(totalPage, page + 1);
            })
          }
        >
          {item}
        </button>
      );
    }
    return item === "..." ? (
      <span key={`ellipsis-${idx}`}>...</span>
    ) : (
      <button
        className={page === item ? "button-active" : ""}
        key={item}
        onClick={() => setPage(item)}
        aria-current={item === page ? "page" : undefined}
      >
        {item}
      </button>
    );
  });
  return (
    <>
      <section aria-labelledby="pinned-title">
        <h2 className="section-title" id="pinned-title">
          {t("home.featured")}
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
                  language={currentLang}
                ></PostCard>
              );
            })}
        </div>
      </section>
      <section aria-labelledby="posts-title">
        <h2 className="section-title" id="posts-title">
          {t("home.latest")}
        </h2>
        <div className="post-list">
          {currentPageContent.map((article, index) => (
            <PostCard
              key={article.meta.id}
              article={article}
              reverse={index % 2 === 1}
              language={currentLang}
            />
          ))}
        </div>
        <div className="pagination">{pagination}</div>
      </section>
    </>
  );
}
