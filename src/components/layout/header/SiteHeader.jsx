import React from "react";
import { siteCopy } from "../../../mocks/site.js";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import "./SiteHeader.css";
import Dropdown from "../../common/Dropdown.jsx";

export default function SiteHeader() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.resolvedLanguage ?? "zh-CN";

  const headLink = {
    label: t("home.articles"),
    to: "",
  };
  const links = [
    { to: "/categories", label: t("home.categories") },
    { to: "/archive", label: t("home.archive") },
    { to: "/series", label: t("home.series") },
  ];

  return (
    <header className="site-header">
      <Link className="brand" to="/">
        Ripples
      </Link>
      <nav className="site-nav" aria-label={t("site.navigation")}>
        <Link to="/">{t("site.home")}</Link>
        <Link to="/about">{t("site.about")}</Link>
        <Dropdown links={links} headLink={headLink}></Dropdown>
      </nav>
      <div className="language-switch" aria-label={currentLang}>
        <button
          onClick={() => {
            i18n.changeLanguage("en");
          }}
          aria-pressed={currentLang === "en"}
        >
          EN
        </button>
        <button
          onClick={() => {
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
