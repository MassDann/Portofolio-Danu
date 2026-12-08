'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';
import { usePathname } from 'next/navigation';
import { DICTIONARY, type UiDictionary } from '@/content/dictionary';
import { parseLocale, type Locale } from '@/content/profile';

export type ThemeMode = 'light' | 'dark';
export type HeroHoverMode = 'full' | 'nick' | null;

const LOCALE_STORAGE_KEY = 'danu-portfolio-locale';
const LOCALE_CHANGE_EVENT = 'danu-locale-change';
const THEME_STORAGE_KEY = 'danu-portfolio-theme';
const THEME_CHANGE_EVENT = 'danu-theme-change';
const PRELOADER_FAILSAFE_MS = 850;

export interface AccentOverride {
  primary: string;
  secondary: string;
}

interface PortfolioContextValue {
  locale: Locale;
  dict: UiDictionary;
  toggleLocale: () => void;
  setLocale: (nextLocale: Locale) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  isSceneReady: boolean;
  markSceneReady: () => void;
  prefersReducedMotion: boolean;
  heroHover: HeroHoverMode;
  setHeroHover: (mode: HeroHoverMode) => void;
  accentOverride: AccentOverride | null;
  setAccentOverride: (override: AccentOverride | null) => void;
  activeCertificateId: string | null;
  openCertificatePreview: (certificateId: string) => void;
  closeCertificatePreview: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function subscribeLocale(onStoreChange: () => void): () => void {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(LOCALE_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(LOCALE_CHANGE_EVENT, onStoreChange);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    return parseLocale(window.localStorage.getItem(LOCALE_STORAGE_KEY));
  } catch {
    return 'id';
  }
}

function getServerLocaleSnapshot(): Locale {
  return 'id';
}

function subscribeTheme(onStoreChange: () => void): () => void {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
}

function getThemeSnapshot(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
    return 'light';
  } catch {
    return 'light';
  }
}

function getServerThemeSnapshot(): ThemeMode {
  return 'light';
}

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', onStoreChange);
  return () => mediaQuery.removeEventListener('change', onStoreChange);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getServerReducedMotionSnapshot(): boolean {
  return false;
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot,
  );
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );

  const [menuOpenOnPath, setMenuOpenOnPath] = useState<string | null>(null);
  const [sceneReadySignal, setSceneReadySignal] = useState(false);
  const [scopedHeroHover, setScopedHeroHover] = useState<{
    path: string;
    mode: HeroHoverMode;
  } | null>(null);
  const [scopedAccent, setScopedAccent] = useState<{
    path: string;
    override: AccentOverride;
  } | null>(null);
  const [scopedCertificate, setScopedCertificate] = useState<{
    path: string;
    id: string;
  } | null>(null);

  const isMenuOpen = menuOpenOnPath === pathname;
  const isSceneReady = sceneReadySignal || prefersReducedMotion;
  const heroHover: HeroHoverMode =
    scopedHeroHover && scopedHeroHover.path === pathname
      ? scopedHeroHover.mode
      : null;
  const accentOverride =
    scopedAccent && scopedAccent.path === pathname
      ? scopedAccent.override
      : null;
  const activeCertificateId =
    scopedCertificate && scopedCertificate.path === pathname
      ? scopedCertificate.id
      : null;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (isSceneReady) return;
    const timer = window.setTimeout(() => {
      setSceneReadySignal(true);
    }, PRELOADER_FAILSAFE_MS);
    return () => window.clearTimeout(timer);
  }, [isSceneReady]);

  const setLocale = useCallback((nextLocale: Locale) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
      window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
    } catch {
      document.documentElement.lang = nextLocale;
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'id' ? 'en' : 'id');
  }, [locale, setLocale]);

  const toggleTheme = useCallback(() => {
    const nextTheme: ThemeMode = theme === 'light' ? 'dark' : 'light';
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
    } catch {
      document.documentElement.dataset.theme = nextTheme;
    }
  }, [theme]);

  const setIsMenuOpen = useCallback(
    (open: boolean) => {
      setMenuOpenOnPath(open ? pathname : null);
    },
    [pathname],
  );

  const toggleMenu = useCallback(() => {
    setMenuOpenOnPath((prev) => (prev === pathname ? null : pathname));
  }, [pathname]);

  const markSceneReady = useCallback(() => {
    setSceneReadySignal(true);
  }, []);

  const setHeroHover = useCallback(
    (mode: HeroHoverMode) => {
      setScopedHeroHover(mode ? { path: pathname, mode } : null);
    },
    [pathname],
  );

  const setAccentOverride = useCallback(
    (override: AccentOverride | null) => {
      setScopedAccent(override ? { path: pathname, override } : null);
    },
    [pathname],
  );

  const openCertificatePreview = useCallback(
    (certificateId: string) => {
      setScopedCertificate({ path: pathname, id: certificateId });
    },
    [pathname],
  );

  const closeCertificatePreview = useCallback(() => {
    setScopedCertificate(null);
  }, []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      locale,
      dict: DICTIONARY[locale],
      toggleLocale,
      setLocale,
      theme,
      toggleTheme,
      isMenuOpen,
      setIsMenuOpen,
      toggleMenu,
      isSceneReady,
      markSceneReady,
      prefersReducedMotion,
      heroHover,
      setHeroHover,
      accentOverride,
      setAccentOverride,
      activeCertificateId,
      openCertificatePreview,
      closeCertificatePreview,
    }),
    [
      locale,
      toggleLocale,
      setLocale,
      theme,
      toggleTheme,
      isMenuOpen,
      setIsMenuOpen,
      toggleMenu,
      isSceneReady,
      markSceneReady,
      prefersReducedMotion,
      heroHover,
      setHeroHover,
      accentOverride,
      setAccentOverride,
      activeCertificateId,
      openCertificatePreview,
      closeCertificatePreview,
    ],
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio(): PortfolioContextValue {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
