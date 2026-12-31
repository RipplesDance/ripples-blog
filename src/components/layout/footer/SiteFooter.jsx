import React from "react";
import { useTranslation } from "react-i18next";
import "./SiteFooter.css";

export default function SiteFooter() {
  const { t, i18n } = useTranslation();
  return (
    <footer className="site-footer">© 2026 Ripples · {t("site.footer")}</footer>
  );
}
