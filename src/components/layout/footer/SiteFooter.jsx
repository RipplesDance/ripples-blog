import React from "react";
import { siteCopy } from "../../../mocks/site.js";
import "./SiteFooter.css";

export default function SiteFooter({ language }) {
  return (
    <footer className="site-footer">
      © 2026 Ripples · {siteCopy[language].footer}
    </footer>
  );
}
