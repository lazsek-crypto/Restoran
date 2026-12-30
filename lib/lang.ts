'use client';

import { useCallback, useSyncExternalStore } from 'react';

export type Lang = 'me' | 'en';
const EVENT = 'atrium-lang';

const subscribe = (notify: () => void) => {
  window.addEventListener(EVENT, notify);
  return () => window.removeEventListener(EVENT, notify);
};
const read = (): Lang => (document.documentElement.dataset.lang === 'en' ? 'en' : 'me');

export function setLang(lang: Lang) {
  const root = document.documentElement;
  root.dataset.lang = lang;
  root.lang = lang === 'en' ? 'en' : 'sr-ME';
  try {
    localStorage.setItem('atrium-lang', lang);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function useLang() {
  const lang = useSyncExternalStore(subscribe, read, () => 'me' as Lang);
  const t = useCallback((me: string, en: string) => (lang === 'en' ? en : me), [lang]);
  return { lang, t };
}
