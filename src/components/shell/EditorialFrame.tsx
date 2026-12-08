'use client';

import React, { useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '@/content/profile';
import { usePortfolio } from '@/context/portfolio-context';

function BubblyMonogramLogo() {
  return (
    <svg
      width="52"
      height="52"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Organic bubbly hollow outline 'dr' monogram */}
      <path
        d="M19.8 9.5C19.8 7.5 21.4 6 23.4 6C25.4 6 27 7.5 27 9.5V36.5C27 38.5 25.4 40 23.4 40H15.2C9.5 40 5.2 35.8 5.2 30.2C5.2 24.6 9.5 20.4 15.2 20.4H19.8V9.5ZM19.8 26.8H15.4C13.1 26.8 11.6 28.2 11.6 30.2C11.6 32.2 13.1 33.6 15.4 33.6H19.8V26.8Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30.4 36.4V23.8C30.4 18.2 34.4 14.8 39.8 14.8C41.7 14.8 43.2 16.3 43.2 18.2C43.2 20.1 41.7 21.6 39.8 21.6C37.9 21.6 36.8 22.6 36.8 24.6V36.4C36.8 38.3 35.4 39.8 33.6 39.8C31.8 39.8 30.4 38.3 30.4 36.4Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NineDotsMenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M11 8.5L18 15.5L25 8.5C25.9 7.6 27.3 7.6 28.2 8.5C29.1 9.4 29.1 10.8 28.2 11.7L21.2 18.7L28.2 25.7C29.1 26.6 29.1 28 28.2 28.9C27.3 29.8 25.9 29.8 25 28.9L18 21.9L11 28.9C10.1 29.8 8.7 29.8 7.8 28.9C6.9 28 6.9 26.6 7.8 25.7L14.8 18.7L7.8 11.7C6.9 10.8 6.9 9.4 7.8 8.5C8.7 7.6 10.1 7.6 11 8.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  const coords = [8, 18, 28];
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      {coords.map((cy) =>
        coords.map((cx) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="2.4"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        )),
      )}
    </svg>
  );
}

function ThemeIcon({ theme }: { theme: 'light' | 'dark' }) {
  if (theme === 'dark') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M12 2.5V5M12 19V21.5M2.5 12H5M19 12H21.5M5.3 5.3L7.1 7.1M16.9 16.9L18.7 18.7M18.7 5.3L16.9 7.1M7.1 16.9L5.3 18.7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function subscribeScroll(onStoreChange: () => void): () => void {
  window.addEventListener('scroll', onStoreChange, { passive: true });
  return () => window.removeEventListener('scroll', onStoreChange);
}

function getScrolledSnapshot(): boolean {
  return window.scrollY > 36;
}

function getServerScrolledSnapshot(): boolean {
  return false;
}

export function EditorialFrame() {
  const pathname = usePathname();
  const isScrolled = useSyncExternalStore(
    subscribeScroll,
    getScrolledSnapshot,
    getServerScrolledSnapshot,
  );
  const {
    locale,
    dict,
    toggleLocale,
    theme,
    toggleTheme,
    isMenuOpen,
    setIsMenuOpen,
    toggleMenu,
    prefersReducedMotion,
  } = usePortfolio();

  const isHome = pathname === '/';
  const showUtilityControls = isHome || isMenuOpen;
  const showScrolledBar = isScrolled && !isMenuOpen;

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen, setIsMenuOpen]);

  const navItems = [
    { href: '/', label: dict.nav.home, index: '01' },
    { href: '/work', label: dict.nav.work, index: '02' },
    { href: '/about', label: dict.nav.about, index: '03' },
    { href: '/contact', label: dict.nav.contact, index: '04' },
  ];

  const isRouteActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-page"
      >
        Skip to main content
      </a>

      <header
        className={`fixed inset-x-0 z-40 px-6 transition-all duration-300 sm:px-12 md:px-20 lg:px-24 no-print ${
          showScrolledBar
            ? 'pointer-events-auto top-0 border-b border-ink/15 bg-page/90 py-2.5 backdrop-blur-md'
            : 'pointer-events-none top-5 md:top-8 lg:top-10'
        }`}
        style={{
          mixBlendMode: showScrolledBar
            ? 'normal'
            : ('var(--header-blend)' as React.CSSProperties['mixBlendMode']),
        }}
      >
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setIsMenuOpen(false)}
            aria-label={PROFILE.fullName}
            className="pointer-events-auto inline-flex min-h-11 items-center gap-4 text-ink"
          >
            <BubblyMonogramLogo />
            <span className="hidden overflow-hidden sm:inline-block">
              <span
                className="inline-block text-[20px] lowercase tracking-tight transition-transform duration-500 ease-out"
                style={{
                  transform: isMenuOpen ? 'translateY(0)' : 'translateY(120%)',
                }}
              >
                <span className="type-wide-medium">{PROFILE.brandPrimary}</span>
                <span>/</span>
                <span className="type-body">{PROFILE.brandSecondary}</span>
              </span>
            </span>
          </Link>

          <div className="pointer-events-auto flex items-center gap-4 sm:gap-6 text-ink">
            <div
              className={`flex items-center gap-4 overflow-hidden sm:gap-5 ${
                showUtilityControls ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <button
                type="button"
                onClick={toggleLocale}
                aria-label={dict.nav.switchLocaleLabel}
                tabIndex={showUtilityControls ? 0 : -1}
                className="inline-flex min-h-11 min-w-8 items-center justify-center text-base uppercase type-body transition-transform duration-500 ease-out"
                style={{
                  transform: showUtilityControls ? 'translateY(0)' : 'translateY(120%)',
                }}
              >
                {locale === 'id' ? 'EN' : 'ID'}
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  theme === 'light'
                    ? dict.nav.switchToDarkLabel
                    : dict.nav.switchToLightLabel
                }
                tabIndex={showUtilityControls ? 0 : -1}
                className="inline-flex min-h-11 min-w-11 items-center justify-center transition-transform duration-500 ease-out"
                style={{
                  transform: showUtilityControls ? 'translateY(0)' : 'translateY(120%)',
                }}
              >
                <ThemeIcon theme={theme} />
              </button>
            </div>

            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
              aria-controls="editorial-menu-overlay"
              aria-label={isMenuOpen ? dict.nav.close : dict.nav.menu}
              className="inline-flex min-h-12 items-center gap-2 text-ink transition-transform duration-300 hover:scale-105"
            >
              <span className="type-wide-medium text-xs lowercase tracking-wide">
                {isMenuOpen ? dict.nav.closeShort : dict.nav.menuShort}
              </span>
              <NineDotsMenuIcon open={isMenuOpen} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="editorial-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.1 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 z-30 flex items-center px-6 sm:px-12 md:px-0 no-print"
          >
            <div className="w-full md:ml-[25%] md:mr-[16vw]">
              <nav aria-label="Overlay navigation">
                <ol className="space-y-1 sm:space-y-2">
                  {navItems.map((item, idx) => {
                    const active = isRouteActive(item.href);
                    return (
                      <motion.li
                        key={item.href}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: prefersReducedMotion ? 0 : 0.05 * idx,
                          duration: 0.4,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setIsMenuOpen(false)}
                          aria-current={active ? 'page' : undefined}
                          className="group inline-flex items-baseline gap-2.5 text-ink"
                        >
                          <span className="type-writer text-sm sm:text-base opacity-80">
                            {item.index}
                          </span>
                          <span
                            className={`menu-wide-link text-5xl uppercase leading-[1.06] tracking-tight sm:text-6xl md:text-[72px] ${active ? 'opacity-100' : 'opacity-90 group-hover:opacity-100'
                              }`}
                          >
                            {item.label}
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ol>
              </nav>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: prefersReducedMotion ? 0 : 0.22,
                  duration: 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-7 flex flex-wrap items-center gap-6 ps-7 text-ink"
              >
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      social.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="type-wide-medium inline-flex min-h-11 items-center gap-1.5 text-lg lowercase transition-opacity hover:opacity-75"
                  >
                    <span aria-hidden="true">&#8599;</span>
                    <span>{social.label.toLowerCase()}</span>
                  </a>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
