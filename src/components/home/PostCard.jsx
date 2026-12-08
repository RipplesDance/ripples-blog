import React from 'react';
import './PostCard.css';

export default function PostCard({ article, reverse, language }) {
  const date = new Intl.DateTimeFormat(language === 'en' ? 'en-GB' : 'zh-CN', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(`${article.date}T00:00:00Z`));

  return (
    <article className={`post-card${reverse ? ' reverse' : ''}`}>
      <img className="post-image" src={`/images/${article.image}`} alt="" loading="lazy" width="600" height="300" />
      <div className="post-content">
        <div className="post-meta">
          <span>{article.category[language]}</span>
          <time dateTime={article.date}>{date}</time>
        </div>
        <h3>{article.title[language]}</h3>
        <p>{article.description[language]}</p>
      </div>
    </article>
  );
}
