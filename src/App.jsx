import React, { useEffect, useState } from "react";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import SiteHeader from "./components/layout/header/SiteHeader.jsx";
import SiteFooter from "./components/layout/footer/SiteFooter.jsx";
import SiteHero from "./components/layout/hero/SiteHero.jsx";
import Profile from "./components/layout/profile/Profile.jsx";
import NotFound from "./pages/NotFound.jsx";
import ArticlePage from "./pages/ArticlePage.jsx";
import "./App.css";
import { useLocation, Routes, Route } from "react-router";
import { useTranslation } from "react-i18next";
import TagsPage from "./pages/TagsPage.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";
import BookmarkPage from "./pages/BookmarkPage.jsx";
import PlaylistPage from "./pages/PlaylistPage.jsx";

export default function App() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const siteTitle = {
    "/": undefined,
    "/about": t("heroTitle.about"),
    "/tags": t("heroTitle.tags"),
    "/projects": t("heroTitle.projects"),
    "/bookmarks": t("heroTitle.bookmarks"),
    "/playlist": t("heroTitle.playlist"),
  };
  const title = siteTitle[location.pathname];

  return (
    <div className="site-page">
      <SiteHeader />
      <SiteHero title={title} />
      <div className="home-layout">
        <Profile />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/posts/:slug" element={<ArticlePage />} />
            <Route path="/tags" element={<TagsPage />} />
            <Route path="/projects" element={<ProjectPage />} />
            <Route path="/bookmarks" element={<BookmarkPage />} />
            <Route path="/playlist" element={<PlaylistPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
