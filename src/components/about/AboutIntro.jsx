import React from "react";
import { mockProfile, profileCopy } from "../../mocks/profile.js";
import "./AboutIntro.css";

export default function AboutIntro({ copy, language, image }) {
  return (
    <section className="about-intro" aria-labelledby="about-title">
      <div className="about-intro-copy">
        <div className="about-identity">
          <img
            src={`/images/${mockProfile.avatar}`}
            alt={profileCopy[language].avatarAlt}
          />
          <span>{copy.eyebrow}</span>
        </div>
        <h2 id="about-title">
          {copy.greeting} <span>{mockProfile.name}.</span>
        </h2>
        <p className="about-role">{copy.role}</p>
        <p className="about-introduction">{copy.introduction}</p>
        <p>{copy.story}</p>
      </div>
      <figure className="about-illustration">
        <img src={`/images/${image}`} alt={copy.illustrationAlt} />
      </figure>
    </section>
  );
}
