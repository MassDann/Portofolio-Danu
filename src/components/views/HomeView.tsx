'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { PROFILE } from '@/content/profile';
import { usePortfolio, type HeroHoverMode } from '@/context/portfolio-context';

export function HomeView() {
  const { dict, prefersReducedMotion, setHeroHover } = usePortfolio();
  const leaveTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
    };
  }, []);

  const activateHover = (mode: Exclude<HeroHoverMode, null>) => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setHeroHover(mode);
  };

  const scheduleClearHover = () => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
    }
    leaveTimerRef.current = window.setTimeout(() => {
      setHeroHover(null);
      leaveTimerRef.current = null;
    }, 90);
  };

  const motionProps = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            delay,
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="flex min-h-dvh w-full flex-col items-center justify-center px-6 py-24 text-center"
    >
      <div className="mx-auto w-full max-w-[1040px]">
        <motion.h1
          id="home-hero-heading"
          {...motionProps(0.06)}
          className="text-[22px] uppercase leading-[1.38] tracking-[0.035em] sm:text-[28px] md:text-[34px] lg:text-[40px] xl:text-[42px]"
        >
          <span className="block md:whitespace-nowrap">
            <span className="hero-outline-text">{dict.home.prefixFull}</span>
            <button
              type="button"
              data-cursor="interactive"
              onMouseEnter={() => activateHover('full')}
              onMouseLeave={scheduleClearHover}
              onFocus={() => activateHover('full')}
              onBlur={scheduleClearHover}
              className="hero-solid-name border-0 bg-transparent p-0 uppercase tracking-[inherit]"
            >
              {PROFILE.displayName.toUpperCase()}
            </button>
          </span>
          <span className="mt-1 block md:whitespace-nowrap">
            <span className="hero-outline-text">{dict.home.prefixNick}</span>
            <button
              type="button"
              data-cursor="interactive"
              onMouseEnter={() => activateHover('nick')}
              onMouseLeave={scheduleClearHover}
              onFocus={() => activateHover('nick')}
              onBlur={scheduleClearHover}
              className="hero-solid-name border-0 bg-transparent p-0 uppercase tracking-[inherit]"
            >
              {PROFILE.nickname.toUpperCase()}
            </button>
          </span>
        </motion.h1>

        <motion.p
          {...motionProps(0.16)}
          className="mx-auto mt-5 max-w-xl text-base leading-[1.55] type-body text-ink sm:text-[18px]"
        >
          <span className="block">{dict.home.subtitleLine1}</span>
          <span className="block">{dict.home.subtitleLine2}</span>
        </motion.p>

        <motion.div
          {...motionProps(0.24)}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-ink"
        >
          <Link
            href="/work"
            className="group type-wide-medium inline-flex min-h-11 items-center gap-2 text-lg lowercase whitespace-nowrap sm:text-[20px]"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >
              &#8594;
            </span>
            <span>{dict.home.ctaWork}</span>
          </Link>

          <Link
            href="/about"
            className="group type-wide-medium inline-flex min-h-11 items-center gap-2 text-lg lowercase whitespace-nowrap sm:text-[20px]"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >
              &#8594;
            </span>
            <span>{dict.home.ctaAbout}</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
