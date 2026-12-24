import React from "react";
import AboutIntro from "../components/about/AboutIntro.jsx";
import AboutFocus from "../components/about/AboutFocus.jsx";
import AboutNotes from "../components/about/AboutNotes.jsx";
import { aboutCopy, aboutImages } from "../mocks/about.js";
import "./AboutPage.css";
import { useTranslation } from "react-i18next";

export default function AboutPage() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.resolvedLanguage ?? "en";
  return (
    <div className="about-main">
      <AboutIntro language={currentLang} />
      <div className="about-details">
        <AboutFocus
          title={t("about.focusTitle")}
          introduction={t("about.focusIntro")}
          items={t("about.focuses", { returnObjects: true })}
        />
        <AboutNotes notes={t("about.notes", { returnObjects: true })} />
      </div>
      <section className="about-site-note" aria-labelledby="about-site-title">
        <h2 id="about-site-title">{t("about.siteNoteTitle")}</h2>
        <p>{t("about.siteNote")}</p>
      </section>
    </div>
  );
}
