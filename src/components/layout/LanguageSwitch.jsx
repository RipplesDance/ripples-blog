import React from 'react';
import { siteCopy } from '../../mocks/site.js';
import './LanguageSwitch.css';

export default function LanguageSwitch({ language, onLanguageChange }) {
  return (
    <div className="language-switch" role="group" aria-label={siteCopy[language].language}>
      <button type="button" lang="en" aria-pressed={language === 'en'} onClick={() => onLanguageChange('en')}>
        EN
      </button>
      <button type="button" lang="zh-CN" aria-pressed={language === 'zh-CN'} onClick={() => onLanguageChange('zh-CN')}>
        中文
      </button>
    </div>
  );
}
