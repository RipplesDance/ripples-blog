import React from 'react';
import { homeCopy, homeImages } from '../../mocks/home.js';
import './HomeHero.css';

// Repeating a 720-unit curve lets each layer loop without exposing an edge.
const ripplePath = 'M-720 60Q-540 10-360 60T0 60T360 60T720 60T1080 60T1440 60T1800 60T2160 60L2160 140H-720Z';

export default function HomeHero({ language }) {
  const copy = homeCopy[language];

  return (
    <section className="hero" aria-labelledby="site-title">
      <picture>
        <source media="(max-width: 700px)" srcSet={`/images/${homeImages.heroSmall}`} />
        <img src={`/images/${homeImages.hero}`} alt={copy.heroAlt} width="1600" height="900" fetchPriority="high" />
      </picture>
      <div className="hero-title">
        <p>Ripples</p>
        <h1 id="site-title">{copy.heroTitle}</h1>
        <span>{copy.heroSubtitle}</span>
      </div>
      <svg className="hero-waves" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path className="ripple ripple-back" d={ripplePath} />
        <path className="ripple ripple-middle" d={ripplePath} />
        <path className="ripple ripple-front" d={ripplePath} />
      </svg>
    </section>
  );
}
