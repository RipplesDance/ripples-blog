import React from "react";
import { mockProfile, profileCopy } from "../../mocks/profile.js";
import "./AboutIntro.css";
import { useTranslation } from "react-i18next";

export default function AboutIntro({ copy, language, image }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.resolvedLanguage ?? "en";
  return (
    <section className="about-intro" aria-labelledby="about-title">
      <div className="about-intro-copy">
        <div className="about-identity">
          <img src={`/images/home/avatar-forest.jpg`} alt={"Ripples' avatar"} />
          <span>{t("about.eyebrow")}</span>
        </div>
        <h2 id="about-title">{t("about.greeting")}</h2>
        <p className="about-role">{t("about.role")}</p>
        <p className="about-introduction">{t("about.introduction")}</p>
        <p>{t("about.story")}</p>
      </div>
      <figure className="about-illustration">
        <img
          src={`/images/home/post-ui-hillside.jpg`}
          alt={t("about.illustrationAlt")}
        />
      </figure>
    </section>
  );
}
