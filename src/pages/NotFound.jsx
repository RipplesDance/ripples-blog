import { notFoundCopy } from "../mocks/notFound.js";
import { Link } from "react-router";
import "./NotFound.css";

export default function NotFound({ language = "en" }) {
  const copy = notFoundCopy[language];
  console.log(copy);
  return (
    <section className="not-found">
      <p className="not-found-code">404 not found</p>
      <h2>{copy.title}</h2>
      <p className="not-found-description">{copy.description}</p>
      <Link className="not-found-home" to="/">
        {copy.backToHome}
      </Link>
    </section>
  );
}
