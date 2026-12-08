import React from 'react';
import './CategoryCard.css';

export default function CategoryCard({ category, language }) {
  return (
    <article className="category">
      <img src={`/images/${category.image}`} alt="" loading="lazy" width="600" height="300" />
      <h3>{category.title[language]}</h3>
      <p>{category.description[language]}</p>
    </article>
  );
}
