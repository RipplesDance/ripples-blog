import React from "react";
import { siteCopy } from "../../../mocks/site.js";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import "./SiteHeader.css";

export default function SiteHeader() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.resolvedLanguage ?? "zh-CN";
  return (
    <header className="site-header">
      <Link className="brand" to="/">
        Ripples
      </Link>
      <nav className="site-nav" aria-label={t("site.navigation")}>
        <Link to="/">{t("site.home")}</Link>
        <Link to="/about">{t("site.about")}</Link>
      </nav>
      <div className="language-switch" aria-label={currentLang}>
        <button
          onClick={() => {
            // onLanguageChange("en");
            i18n.changeLanguage("en");
          }}
          aria-pressed={currentLang === "en"}
        >
          EN
        </button>
        <button
          onClick={() => {
            // onLanguageChange("zh-CN");
            i18n.changeLanguage("zh-CN");
          }}
          aria-pressed={currentLang === "zh"}
        >
          中文
        </button>
      </div>
    </header>
  );
}
