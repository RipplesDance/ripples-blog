import React from "react";
import { profileCopy, mockProfile } from "../../../mocks/profile.js";
import {
  getTopTags,
  getArticleStatus,
} from "../../../content/articles/articles.js";
import "./Profile.css";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";

export default function Profile({ language }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.resolvedLanguage ?? "en";
  const tags = getTopTags(currentLang, 5);
  const articleStatus = getArticleStatus(currentLang);
  return (
    <aside className="profile" aria-label={t("profile.profileLabel")}>
      <div className="profile-avatar">
        <img
          src={`/images/${mockProfile.avatar}`}
          alt={t("profile.avatarAlt")}
        />
      </div>
      <h2 className="profile-name">{t("profile.name")}</h2>
      <p className="profile-role">{t("profile.profileRole")}</p>
      <p className="profile-intro">{t("profile.profileIntro")}</p>

      <div className="profile-socials" aria-label={t("profile.profileSocials")}>
        {mockProfile.socials.map((social) => (
          <a
            className="profile-social"
            key={social.id}
            href={social.href}
            target="_blank"
            aria-label={social.label[currentLang]}
            title={social.label[currentLang]}
          >
            <img src={social.src} alt={social.label[currentLang]} />
          </a>
        ))}
      </div>
      <section className="profile-status">
        <Link to={undefined}>
          <span>{t("profile.status-articles")}</span>
          <span>{articleStatus.articleNum}</span>
        </Link>
        <Link to={undefined}>
          <span>{t("profile.status-tags")}</span>
          <span>{articleStatus.tagNum}</span>
        </Link>
        <Link to={undefined}>
          <span>{t("profile.status-chars")}</span>
          <span>{Math.round(articleStatus.charNum / 1000, 2) + "k"}</span>
        </Link>
      </section>

      <section className="profile-section">
        <h3 className="my-2">{t("profile.profileTag")}</h3>

        <ul className="profile-category-list">
          {tags.map((tag) => (
            <li key={tag[0]}>
              <img
                src="/images/icons/lucide/folder.svg"
                alt="folder"
                aria-hidden="true"
              />
              <span>{tag[0]}</span>
              <span className="profile-category-count">{tag[1]}</span>
            </li>
          ))}
          <li className="other-tags">
            {t("profile.otherTags", {
              count: articleStatus.tagNum - 5, // only displayed 5 tags
            })}
          </li>
        </ul>
      </section>
    </aside>
  );
}
