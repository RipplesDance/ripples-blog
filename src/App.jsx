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

export default function App() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const siteTitle = {
    "/": undefined,
    "/about": t("heroTitle.about"),
  };
  console.log(location);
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
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
