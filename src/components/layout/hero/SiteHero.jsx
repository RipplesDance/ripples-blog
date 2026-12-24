import React from "react";
import { homeCopy, homeImages, homeHeroText } from "../../../mocks/home.js";
import HeroTypewriter from "./HeroTypewriter.jsx";
import { mockProfile } from "../../../mocks/profile.js";
import "./SiteHero.css";
import { useTranslation } from "react-i18next";

// Repeating a 720-unit curve lets each layer loop without exposing an edge.
const ripplePath =
  "M-720 60Q-540 10-360 60T0 60T360 60T720 60T1080 60T1440 60T1800 60T2160 60L2160 140H-720Z";

export default function SiteHero({ title }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.resolvedLanguage ?? "en";

  return (
    <section className="hero">
      <picture>
        <source srcSet={`/images/${homeImages.heroSmall}`} />
        <img
          src={`/images/${homeImages.hero}`}
          alt={t("home.heroAlt")}
          fetchPriority="high"
        />
      </picture>
      <div className="hero-title">
        <div className="hero-content">
          <h1 id="site-title" lang="en">
            {title || homeHeroText.title}
          </h1>
          {!title && (
            <>
              <p className="hero-subtitle" lang="en">
                <HeroTypewriter />
              </p>
              <div className="hero-socials" aria-label={t("home.heroSocials")}>
                {mockProfile.socials.map((item) => (
                  <a
                    className={`hero-social hero-social--${item.id}`}
                    key={item.id}
                    href={item.href}
                    target={item.id === "email" ? undefined : "_blank"}
                    aria-label={item.label[currentLang]}
                    title={item.label[currentLang]}
                  >
                    <img src={item.src} width="25px" height="25px" />
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
      <svg
        className="hero-waves"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path className="ripple ripple-back" d={ripplePath} />
        <path className="ripple ripple-middle" d={ripplePath} />
        <path className="ripple ripple-front" d={ripplePath} />
      </svg>
    </section>
  );
}
