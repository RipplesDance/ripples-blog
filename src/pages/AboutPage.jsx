import React from "react";
import AboutIntro from "../components/about/AboutIntro.jsx";
import AboutFocus from "../components/about/AboutFocus.jsx";
import AboutNotes from "../components/about/AboutNotes.jsx";
import { aboutCopy, aboutImages } from "../mocks/about.js";
import "./AboutPage.css";

export default function AboutPage({ language }) {
  const copy = aboutCopy[language];

  return (
    <div className="about-main">
      <AboutIntro
        copy={copy}
        language={language}
        image={aboutImages.landscape}
      />
      <div className="about-details">
        <AboutFocus
          title={copy.focusTitle}
          introduction={copy.focusIntro}
          items={copy.focuses}
        />
        <AboutNotes notes={copy.notes} />
      </div>
      <section className="about-site-note" aria-labelledby="about-site-title">
        <h2 id="about-site-title">{copy.siteNoteTitle}</h2>
        <p>{copy.siteNote}</p>
      </section>
    </div>
  );
}
