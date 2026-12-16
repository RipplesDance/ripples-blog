import React from "react";
import { siteCopy } from "../../../mocks/site.js";
import "./SiteHeader.css";

export default function SiteHeader({
  page,
  language,
  onLanguageChange,
  onNavigate,
}) {
  const i8n = siteCopy[language];

  return (
    <header className="site-header">
      <a className="brand" href="/" onClick={onNavigate}>
        Ripples
      </a>
      <nav className="site-nav" aria-label={i8n.navigation}>
        <a href="/" onClick={onNavigate}>
          {i8n.home}
        </a>
        <a href="/about" onClick={onNavigate}>
          {i8n.about}
        </a>
      </nav>
      <div className="language-switch" aria-label={siteCopy[language].language}>
        <button
          onClick={() => onLanguageChange("en")}
          aria-pressed={language === "en"}
        >
          EN
        </button>
        <button
          onClick={() => onLanguageChange("zh-CN")}
          aria-pressed={language === "zh-CN"}
        >
          中文
        </button>
      </div>
    </header>
  );
}
