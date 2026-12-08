import React from "react";
import { profileCopy, mockProfile } from "../../mocks/profile.js";
import './Profile.css';

function ProfileIcon({ name }) {
  if (name === "github") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.61-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.26-.45-1.28.1-2.66 0 0 .84-.27 2.75 1.03a9.58 9.58 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.66.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "folder" && (
        <path d="M3 7V5a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7Z" />
      )}
      {name === "tag" && (
        <>
          <path d="M3 3h8l10 10-8 8L3 11Z" />
          <circle cx="7.5" cy="7.5" r=".8" />
        </>
      )}
      {name === "x" && (
        <>
          <path d="M4 3h4l12 18h-4ZM20 3 4 21" />
        </>
      )}
      {name === "rss" && (
        <>
          <circle cx="5" cy="19" r="1.2" fill="currentColor" stroke="none" />
          <path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" />
        </>
      )}
    </svg>
  );
}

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

      <div
        className="profile-socials"
        role="group"
        aria-label={copy.profileSocials}
      >
        {mockProfile.socials.map((social) => (
          <span
            className="profile-social"
            key={social.id}
            role="img"
            aria-label={social.label}
            title={social.label}
          >
            <ProfileIcon name={social.id} />
          </span>
        ))}
      </div>

      <section
        className="profile-section"
        aria-labelledby="profile-categories-title"
      >
        <h3 id="profile-categories-title">
          <ProfileIcon name="folder" />
          {copy.profileCategories}
        </h3>
        <ul className="profile-category-list">
          {mockProfile.categories.map((category) => (
            <li key={category.id}>
              <ProfileIcon name="folder" />
              <span>{category.label[language]}</span>
              <span className="profile-category-count">{category.count}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="profile-section" aria-labelledby="profile-tags-title">
        <h3 id="profile-tags-title">
          <ProfileIcon name="tag" />
          {copy.profileTags}
        </h3>
        <ul className="profile-tag-list">
          {mockProfile.tags.map((tag) => (
            <li key={tag.id}>{tag.label[language]}</li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
