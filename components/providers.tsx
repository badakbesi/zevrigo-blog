'use client';

/** Penyedia bahasa (id/en) dan tema (terang/gelap) situs: state React + localStorage, sinkron dengan kelas `dark`
 * di <html> yang sudah diset lebih dulu oleh skrip inline di layout.tsx (mencegah kedipan sebelum React hidup). */

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  detectInitialLang,
  detectInitialTheme,
  LANG_STORAGE_KEY,
  TEXT,
  THEME_STORAGE_KEY,
  type Dict,
  type Lang,
  type Theme,
} from '@/lib/i18n';

interface SiteContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: Dict;
  theme: Theme;
  toggleTheme: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProviders({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('id');
  const [theme, setThemeState] = useState<Theme>('light');

  useEffect(() => {
    const initialLang = detectInitialLang();
    setLangState(initialLang);
    document.documentElement.lang = initialLang;
    // Kelas `dark` sudah diset skrip inline di layout.tsx sebelum cat pertama; di sini hanya menyamakan state React.
    setThemeState(detectInitialTheme());
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // localStorage tidak tersedia; bahasa tetap berubah untuk sesi ini saja.
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'id' ? 'en' : 'id');
  }, [lang, setLang]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // localStorage tidak tersedia; tema tetap berubah untuk sesi ini saja.
      }
      return next;
    });
  }, []);

  return (
    <SiteContext.Provider value={{ lang, setLang, toggleLang, t: TEXT[lang], theme, toggleTheme }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used within SiteProviders');
  }
  return ctx;
}
