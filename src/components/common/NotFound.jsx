import React, { useId } from "react";
import { notFoundCopy } from "../../mocks/notFound.js";
import "./NotFound.css";

export default function NotFound({ language = "en", onNavigate }) {
  const titleId = useId();
  const copy = notFoundCopy[language];

  return (
    <section className="not-found" aria-labelledby={titleId}>
      <p className="not-found-code">404</p>
      <h2 id={titleId}>{copy.title}</h2>
      <p className="not-found-description">{copy.description}</p>
      <a className="not-found-home" href="/" onClick={onNavigate}>
        {copy.backToHome}
      </a>
    </section>
  );
}
