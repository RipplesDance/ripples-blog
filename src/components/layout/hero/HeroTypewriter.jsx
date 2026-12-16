import React, { useEffect, useState } from "react";
import { homeHeroText } from "../../../mocks/home.js";
import "./HeroTypewriter.css";

export default function HeroTypewriter() {
  const [text, setText] = useState("");
  const words = homeHeroText.words;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    let wordIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function tick() {
      const word = words[wordIndex];
      characterIndex += deleting ? -1 : 1;
      setText(word.slice(0, characterIndex));

      let delay = deleting ? 60 : 110;
      if (!deleting && characterIndex === word.length) {
        deleting = true;
        delay = 1300;
      } else if (deleting && characterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 350;
      }
      timer = window.setTimeout(tick, delay);
    }

    function start() {
      window.clearTimeout(timer);
      wordIndex = 0;
      characterIndex = 0;
      deleting = false;
      setText(motion.matches ? words.join(" · ") : "");
      if (!motion.matches) timer = window.setTimeout(tick, 350);
    }

    start();
    motion.addEventListener("change", start);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", start);
    };
  }, [words]);

  return (
    <span className="hero-typewriter">
      <span className="hero-typewriter-label">{words.join(", ")}</span>
      <span className="hero-typewriter-text" aria-hidden="true">
        {text}
        <span className="hero-typewriter-cursor" />
      </span>
    </span>
  );
}
