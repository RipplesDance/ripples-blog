import React, { useEffect, useState } from 'react';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import SiteHeader from './components/layout/SiteHeader.jsx';
import SiteFooter from './components/layout/SiteFooter.jsx';
import { homeCopy } from './mocks/home.js';
import { aboutCopy } from './mocks/about.js';
import './App.css';

const currentPage = () => window.location.hash.replace(/\/$/, '') === '#/about' ? 'about' : 'home';

export default function App() {
  const [page, setPage] = useState(currentPage);
  const [language, setLanguage] = useState('en');
  const copy = page === 'about' ? aboutCopy[language] : homeCopy[language];

  useEffect(() => {
    const handleNavigation = () => setPage(currentPage());
    window.addEventListener('hashchange', handleNavigation);
    return () => window.removeEventListener('hashchange', handleNavigation);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = copy.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.pageDescription);
  }, [language, copy]);

  return (
    <div className={`site-page ${page}-page`} lang={language}>
      <SiteHeader page={page} language={language} onLanguageChange={setLanguage} />
      {page === 'about' ? <AboutPage language={language} /> : <HomePage language={language} />}
      <SiteFooter language={language} />
    </div>
  );
}
