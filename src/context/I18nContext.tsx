import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations, Translations } from '@/lib/i18n';
import { storage } from '@/lib/storage';

interface I18nContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: Translations;
}

const I18nContext = createContext<I18nContextType | null>(null);

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    return storage.getLanguage() || 'es';
  });

  const setLanguage = (lang: string) => {
    setLanguageState(lang);
    storage.setLanguage(lang);
  };

  const t = translations[language] || translations.es;

  useEffect(() => {
    storage.setLanguage(language);
  }, [language]);

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
};