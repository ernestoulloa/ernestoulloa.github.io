import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Locale, UiStrings } from '../data/types';
import { UI_STRINGS } from '../data/uiStrings';

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: UiStrings;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'ernesto-log-lang';

function getInitialLocale(): Locale {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('lang');
    if (attr === 'en' || attr === 'es' || attr === 'de') {
      return attr;
    }
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'es' || saved === 'de') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    document.documentElement.setAttribute('lang', locale);
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: UI_STRINGS[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
