import React from "react";
import { siteCopy } from "../../../mocks/site.js";
import { Link } from "react-router";
import "./SiteHeader.css";

export default function SiteHeader({ language, onLanguageChange }) {
  const i8n = siteCopy[language];

  return (
    <header className="site-header">
      <Link className="brand" to="/">
        Ripples
      </Link>
      <nav className="site-nav" aria-label={i8n.navigation}>
        <Link to="/">{i8n.home}</Link>
        <Link to="/about">{i8n.about}</Link>
      </nav>
      <div className="language-switch" aria-label={siteCopy[language].language}>
        <button
          onClick={() => {
            onLanguageChange("en");
          }}
          aria-pressed={language === "en"}
        >
          EN
        </button>
        <button
          onClick={() => {
            onLanguageChange("zh-CN");
          }}
          aria-pressed={language === "zh-CN"}
        >
          中文
        </button>
      </div>
    </header>
  );
}
