import React from 'react';
import LanguageSwitch from './LanguageSwitch.jsx';
import { siteCopy } from '../../mocks/site.js';
import './SiteHeader.css';

export default function SiteHeader({ page, language, onLanguageChange }) {
  const copy = siteCopy[language];

  return (
    <header className={`site-header site-header--${page === 'home' ? 'home' : 'inner'}`}>
      <a className="brand" href="#/">Ripples</a>
      <nav className="site-nav" aria-label={copy.navigation}>
        <a href="#/" aria-current={page === 'home' ? 'page' : undefined}>{copy.home}</a>
        <a href="#/about" aria-current={page === 'about' ? 'page' : undefined}>{copy.about}</a>
      </nav>
      <LanguageSwitch language={language} onLanguageChange={onLanguageChange} />
    </header>
  );
}
