import { notFoundCopy } from "../mocks/notFound.js";
import { Link } from "react-router";
import "./NotFound.css";
import { useTranslation } from "react-i18next";

export default function NotFound() {
  const { t, i18n } = useTranslation();
  return (
    <section className="not-found">
      <p className="not-found-code">404 not found</p>
      <h2>{t("notFound.title")}</h2>
      <p className="not-found-description">{t("notFound.description")}</p>
      <Link className="not-found-home" to="/">
        {t("notFound.backToHome")}
      </Link>
    </section>
  );
}
