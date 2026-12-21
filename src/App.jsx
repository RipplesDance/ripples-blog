import React, { useEffect, useState } from "react";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import SiteHeader from "./components/layout/header/SiteHeader.jsx";
import SiteFooter from "./components/layout/footer/SiteFooter.jsx";
import SiteHero from "./components/layout/hero/SiteHero.jsx";
import Profile from "./components/layout/profile/Profile.jsx";
import NotFound from "./pages/NotFound.jsx";
import ArticlePage from "./pages/ArticlePage.jsx";
import { homeCopy } from "./mocks/home.js";
import { aboutCopy } from "./mocks/about.js";
import { notFoundCopy } from "./mocks/notFound.js";
import "./App.css";
import { useLocation, Routes, Route } from "react-router";

export default function App() {
  // language settings
  const localLanguage = localStorage.getItem("language") ?? "en";
  const location = useLocation();
  const [language, setLanguage] = useState(localLanguage);

  // page settings
  const page = location.pathname;
  const copy = page === "/about" ? aboutCopy[language] : homeCopy[language];
  const pageTitle =
    page === "/not-found"
      ? `${notFoundCopy[language].title} | Ripples`
      : copy.pageTitle;

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = pageTitle;
    localStorage.setItem("language", language);
  }, [language, pageTitle]);

  return (
    <div className="site-page" lang={language}>
      <SiteHeader language={language} onLanguageChange={setLanguage} />
      <SiteHero language={language} />
      <div className="home-layout">
        <Profile language={language} />
        <main>
          <Routes>
            <Route path="/" element={<HomePage language={language} />} />
            <Route path="/about" element={<AboutPage language={language} />} />
            <Route
              path="/posts/:slug"
              element={<ArticlePage language={language} />}
            />
            <Route path="*" element={<NotFound language={language} />} />
          </Routes>
        </main>
      </div>
      <SiteFooter language={language} />
    </div>
  );
}
