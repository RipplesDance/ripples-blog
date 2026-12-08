import React from 'react';
import './AboutFocus.css';

export default function AboutFocus({ title, introduction, items }) {
  return (
    <section className="about-focus" aria-labelledby="about-focus-title">
      <h2 id="about-focus-title">{title}</h2>
      <p className="about-section-intro">{introduction}</p>
      <ul className="about-focus-list">
        {items.map(item => (
          <li key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <p className="about-tools">{item.tools}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
