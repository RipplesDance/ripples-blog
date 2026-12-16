import React from "react";
import { homeCopy, homeImages, homeHeroText } from "../../../mocks/home.js";
import HeroTypewriter from "./HeroTypewriter.jsx";
import { mockProfile } from "../../../mocks/profile.js";
import "./SiteHero.css";

// Repeating a 720-unit curve lets each layer loop without exposing an edge.
const ripplePath =
  "M-720 60Q-540 10-360 60T0 60T360 60T720 60T1080 60T1440 60T1800 60T2160 60L2160 140H-720Z";

export default function SiteHero({ language, title, phase }) {
  const copy = homeCopy[language];

  return (
    <section className="hero">
      <picture>
        <source srcSet={`/images/${homeImages.heroSmall}`} />
        <img
          src={`/images/${homeImages.hero}`}
          alt={copy.heroAlt}
          fetchPriority="high"
        />
      </picture>
      <div className="hero-title">
        <div className={`hero-content page-transition--${phase}`}>
          <h1 id="site-title" lang="en">
            {title || homeHeroText.title}
          </h1>
          {!title && (
            <>
              <p className="hero-subtitle" lang="en">
                <HeroTypewriter />
              </p>
              <div className="hero-socials" aria-label={copy.heroSocials}>
                {mockProfile.socials.map((item) => (
                  <a
                    className={`hero-social hero-social--${item.id}`}
                    key={item.id}
                    href={item.href}
                    target={item.id === "email" ? undefined : "_blank"}
                    aria-label={item.label[language]}
                    title={item.label[language]}
                  >
                    <img src={item.src} alt="" width="25" height="25" />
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
