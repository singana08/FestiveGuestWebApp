import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from './translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language; // so screen readers and search engines know which language is showing
  }, [language]);

  const t = (key) => {
    // Fall back to English text (not the raw key) when a translation is missing.
    // Uses `in` rather than `||` so a legitimately empty string ('') isn't
    // treated as "missing" and overridden by the English fallback.
    const dict = translations[language];
    if (dict && key in dict) return dict[key];
    if (key in translations.en) return translations.en[key];
    return key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'te' : 'en');
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components -- the hook belongs with its provider
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
