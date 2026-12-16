import React from "react";
import { profileCopy, mockProfile } from "../../../mocks/profile.js";
import "./Profile.css";

export default function Profile({ language }) {
  const copy = profileCopy[language];

  return (
    <aside className="profile" aria-label={copy.profileLabel}>
      <div className="profile-avatar">
        <img
          src={`/images/${mockProfile.avatar}`}
          alt={copy.avatarAlt}
          width="112"
          height="112"
        />
      </div>
      <h2 className="profile-name">{mockProfile.name}</h2>
      <p className="profile-role">{copy.profileRole}</p>
      <p className="profile-intro">{copy.profileIntro}</p>

      <div className="profile-socials" aria-label={copy.profileSocials}>
        {mockProfile.socials.map((social) => (
          <a
            className="profile-social"
            key={social.id}
            href={social.href}
            target="_blank"
            aria-label={social.label[language]}
            title={social.label[language]}
          >
            <img src={social.src} alt={social.label[language]} />
          </a>
        ))}
      </div>

      <section
        className="profile-section"
        aria-labelledby="profile-categories-title"
      >
        <div id="profile-categories-title">
          <img
            src="/images/icons/lucide/folder.svg"
            alt="folder"
            aria-hidden="true"
          />
          <h3>{copy.profileCategories}</h3>
        </div>
        <ul className="profile-category-list">
          {mockProfile.categories.map((category) => (
            <li key={category.id}>
              <img
                src="/images/icons/lucide/folder.svg"
                alt=""
                aria-hidden="true"
              />
              <span>{category.label[language]}</span>
              <span className="profile-category-count">{category.count}</span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
