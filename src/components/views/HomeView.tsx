'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { PROFILE } from '@/content/profile';
import { usePortfolio } from '@/context/portfolio-context';

export function HomeView() {
  const { dict, prefersReducedMotion, setHeroHover } = usePortfolio();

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
      <div className="mx-auto w-full max-w-[1120px]">
        <motion.h1
          id="home-hero-heading"
          {...motionProps(0.06)}
          className="text-[20px] uppercase leading-[1.38] tracking-[0.03em] sm:text-[26px] md:text-[31px] lg:text-[35px] xl:text-[38px]"
        >
          <span className="block md:whitespace-nowrap">
            <span className="hero-outline-text">{dict.home.prefixFull}</span>
            <span
              data-cursor="interactive"
              onMouseEnter={() => setHeroHover('full')}
              onMouseLeave={() => setHeroHover(null)}
              className="hero-solid-name"
            >
              {PROFILE.fullName.toUpperCase()}
            </span>
          </span>
          <span className="mt-1 block md:whitespace-nowrap">
            <span className="hero-outline-text">{dict.home.prefixNick}</span>
            <span
              data-cursor="interactive"
              onMouseEnter={() => setHeroHover('nick')}
              onMouseLeave={() => setHeroHover(null)}
              className="hero-solid-name"
            >
              {PROFILE.nickname.toUpperCase()}
            </span>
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
