import React, { useEffect, useState } from "react";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import SiteHeader from "./components/layout/header/SiteHeader.jsx";
import SiteFooter from "./components/layout/footer/SiteFooter.jsx";
import SiteHero from "./components/layout/hero/SiteHero.jsx";
import Profile from "./components/layout/profile/Profile.jsx";
import NotFound from "./components/common/NotFound.jsx";
import usePageNavigation from "./hooks/usePageNavigation.js";
import { homeCopy } from "./mocks/home.js";
import { aboutCopy } from "./mocks/about.js";
import { notFoundCopy } from "./mocks/notFound.js";
import "./App.css";
import "./styles/page-transitions.css";

export default function App() {
  const {
    page: pathname,
    phase,
    navigate,
    finishTransition,
  } = usePageNavigation();
  const [language, setLanguage] = useState("en");
  const page =
    pathname === "/" ? "home" : pathname === "/about" ? "about" : "not-found";
  const copy = page === "about" ? aboutCopy[language] : homeCopy[language];
  const pageTitle =
    page === "not-found"
      ? `${notFoundCopy[language].title} | Ripples`
      : copy.pageTitle;
  const pageDescription =
    page === "not-found"
      ? notFoundCopy[language].description
      : copy.pageDescription;
  const mainLabel =
    page === "not-found" ? notFoundCopy[language].title : copy.mainLabel;
  const heroTitle =
    page === "home" ? undefined : page === "about" ? "About me?" : "404";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = pageTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", pageDescription);
  }, [language, pageTitle, pageDescription]);

  return (
    <div className={`site-page ${page}-page`} lang={language}>
      <SiteHeader
        page={page}
        language={language}
        onLanguageChange={setLanguage}
        onNavigate={navigate}
      />
      <SiteHero language={language} title={heroTitle} phase={phase} />
      <div className="home-layout">
        <Profile language={language} />
        <main
          className={`home-main page-transition--${phase}`}
          aria-label={mainLabel}
          aria-busy={phase !== "idle"}
          onAnimationEnd={finishTransition}
        >
          {page === "home" ? (
            <HomePage language={language} />
          ) : page === "about" ? (
            <AboutPage language={language} />
          ) : (
            <NotFound language={language} onNavigate={navigate} />
          )}
        </main>
      </div>
      <SiteFooter language={language} />
    </div>
  );
}
