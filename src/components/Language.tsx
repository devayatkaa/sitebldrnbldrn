'use client';
import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react';
import { languageKey, messages, type Language } from '../data/i18n';

const LanguageContext = createContext<{ lang: Language; select: (lang: Language) => void } | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('ru');
  useLayoutEffect(() => {
    if (document.documentElement.lang === 'en') setLang('en');
  }, []);
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (root.hasAttribute('data-translating') && lang === 'ru') return;
    root.lang = lang;
    delete root.dataset.translating;
  }, [lang]);

  function select(next: Language) {
    setLang(next);
    try { localStorage.setItem(languageKey, next); } catch {}
  }
  return <LanguageContext.Provider value={{ lang, select }}>
    <meta name="description" content={messages[lang].description} />
    {children}
  </LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('Missing LanguageProvider');
  return { ...value, t: messages[value.lang] };
}

export function LanguageSwitch() {
  const { lang, select, t } = useLanguage();
  return <button type="button" className="languages mono" aria-label={t.language}
    onClick={() => select(lang === 'ru' ? 'en' : 'ru')}>
    <span lang="ru" aria-current={lang === 'ru'}>RU</span>
    <span aria-hidden="true">/</span>
    <span lang="en" aria-current={lang === 'en'}>EN</span>
  </button>;
}
