import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { pt, type Copy } from '../content/copy.ts';
import { en } from '../content/en.ts';
import { detailsByLanguage } from '../content/details.ts';

type Language = keyof typeof detailsByLanguage;
const copies: Record<Language, Copy> = { 'pt-BR': pt, en };
const storageKey = 'af-diamond-language';

function initialLanguage(): Language {
  const parameter = new URLSearchParams(location.search).get('lang');
  if (parameter === 'en' || parameter === 'pt-BR') return parameter;
  try {
    if (localStorage.getItem(storageKey) === 'en') return 'en';
  } catch {
    // The URL still preserves language when browser storage is disabled.
  }
  return 'pt-BR';
}

const LanguageContext = createContext({
  language: 'pt-BR' as Language,
  copy: pt,
  details: detailsByLanguage['pt-BR'],
  changeLanguage: (_language: Language) => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState(initialLanguage);
  const details = detailsByLanguage[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = details.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', details.description);
    for (const attribute of ['title', 'description'] as const) {
      document.querySelector(`meta[property="og:${attribute}"]`)?.setAttribute('content', details[attribute]);
      document.querySelector(`meta[name="twitter:${attribute}"]`)?.setAttribute('content', details[attribute]);
    }
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', language === 'en' ? 'en_US' : 'pt_BR');
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // Keep the visible language switch available.
    }
  }, [details, language]);

  function changeLanguage(next: Language) {
    const url = new URL(location.href);
    url.searchParams.set('lang', next);
    history.replaceState(history.state, '', url);
    setLanguage(next);
  }

  return (
    <LanguageContext.Provider value={{ language, copy: copies[language], details, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
