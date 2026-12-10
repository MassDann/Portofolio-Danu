'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { PROFILE } from '@/content/profile';
import { PROJECTS } from '@/content/projects';
import { usePortfolio, type HeroHoverMode } from '@/context/portfolio-context';
import { ProjectArtwork } from '@/components/views/ProjectArtwork';
import { SiteFooter } from '@/components/shell/SiteFooter';

export function HomeView() {
  const { locale, dict, prefersReducedMotion, setHeroHover } = usePortfolio();
  const leaveTimerRef = useRef<number | null>(null);
  const featuredProjects = PROJECTS.slice(0, 3);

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
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: {
          delay,
          duration: 0.2,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section
        aria-labelledby="home-hero-heading"
        className="flex min-h-[82dvh] w-full flex-col items-center justify-between px-6 pt-28 pb-10 text-center sm:px-12 md:pt-32"
      >
        <div aria-hidden="true" className="h-2" />

        <div className="mx-auto my-auto w-full max-w-[1080px] py-8">
          <motion.h1
            id="home-hero-heading"
            {...motionProps(0)}
            className="text-[24px] uppercase leading-[1.34] tracking-[0.03em] sm:text-[30px] md:text-[36px] lg:text-[42px] xl:text-[46px]"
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

            <span className="mt-1.5 block md:whitespace-nowrap">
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

          <motion.div
            {...motionProps(0.04)}
            className="mx-auto mt-6 max-w-2xl space-y-1.5"
          >
            <p className="text-sm leading-relaxed type-wide-medium text-ink sm:text-base md:text-[18px]">
              {dict.home.subtitle}
            </p>
            <p className="type-writer text-xs text-ink-subtle sm:text-[13px]">
              {dict.home.valueLine}
            </p>
          </motion.div>

          <motion.div
            {...motionProps(0.08)}
            className="mt-9 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-ink sm:gap-x-14"
          >
            <Link
              href="/work"
              className="group type-wide-medium inline-flex min-h-11 items-center gap-2.5 border-b-2 border-accent pb-0.5 text-lg lowercase whitespace-nowrap text-brand transition-colors hover:text-ink sm:text-[20px]"
            >
              <span
                aria-hidden="true"
                className="inline-block text-accent-ink transition-transform duration-300 group-hover:translate-x-1"
              >
                &#8594;
              </span>
              <span>{dict.home.ctaWork}</span>
            </Link>

            <Link
              href="/about"
              className="group type-wide-medium inline-flex min-h-11 items-center gap-2.5 border-b-[1.5px] border-line pb-0.5 text-lg lowercase whitespace-nowrap text-ink transition-colors hover:border-accent sm:text-[20px]"
            >
              <span
                aria-hidden="true"
                className="inline-block text-brand transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent-ink"
              >
                &#8594;
              </span>
              <span>{dict.home.ctaAbout}</span>
            </Link>

            <a
              href={PROFILE.cvUrl}
              download="CV-Mochamad-Danu-Rizkyarto.pdf"
              className="group type-wide-medium inline-flex min-h-11 items-center gap-2 border-b-[1.5px] border-line pb-0.5 text-lg lowercase whitespace-nowrap text-ink transition-colors hover:border-accent sm:text-[20px]"
            >
              <span
                aria-hidden="true"
                className="inline-block text-accent-ink transition-transform duration-300 group-hover:translate-y-0.5"
              >
                &#8595;
              </span>
              <span>{dict.home.ctaCv}</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Featured Work Preview Section */}
      <section
        id="featured-work"
        aria-labelledby="featured-work-heading"
        className="mx-auto w-full max-w-[1060px] px-6 pt-12 pb-20 sm:px-12 lg:px-8"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b-2 border-brand pb-3">
          <h2
            id="featured-work-heading"
            className="text-2xl uppercase type-wide-bold leading-none text-brand sm:text-[32px]"
          >
            {dict.home.featuredHeading}
          </h2>

          <Link
            href="/work"
            className="group type-wide-medium inline-flex min-h-10 items-center gap-2 text-sm lowercase text-ink-subtle transition-colors hover:text-brand sm:text-base"
          >
            <span>
              {dict.home.viewAllWorkCta} ({PROJECTS.length})
            </span>
            <span
              aria-hidden="true"
              className="inline-block text-accent-ink transition-transform duration-300 group-hover:translate-x-1"
            >
              &#8594;
            </span>
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredProjects.map((project) => {
            const localized = project.copy[locale];
            return (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="surface-card group flex flex-col overflow-hidden rounded-[24px] border border-line bg-card transition-colors hover:border-accent"
              >
                <div className="h-[176px] w-full shrink-0 overflow-hidden">
                  <ProjectArtwork
                    project={project}
                    title={localized.title}
                    badge={localized.credentialBadge}
                    compact
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 text-ink">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="type-writer text-xs text-ink-subtle">
                        {project.indexLabel} · {project.year}
                      </span>
                      <span className="text-xs type-body text-ink-subtle">
                        {localized.category}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg lowercase type-wide-bold leading-snug text-ink">
                      {localized.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed type-body text-ink-subtle sm:text-sm">
                      {localized.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-3.5">
                    <span className="truncate type-writer text-[11px] text-ink-subtle">
                      {project.stack.slice(0, 3).join(' · ')}
                    </span>
                    <span className="type-wide-medium inline-flex shrink-0 items-center gap-1 text-xs lowercase text-brand group-hover:text-accent-ink">
                      <span>{dict.work.readCaseStudyCta}</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-300 group-hover:translate-x-0.5"
                      >
                        &#8594;
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Compact Experience Summary Section */}
        <section
          aria-labelledby="home-experience-heading"
          className="mt-20 border-t-2 border-brand pt-8"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="home-experience-heading"
              className="text-xl uppercase type-wide-bold leading-none text-brand sm:text-[26px]"
            >
              {dict.home.experienceHeading}
            </h2>
            <Link
              href="/about"
              className="group type-wide-medium inline-flex min-h-9 items-center gap-1.5 text-sm lowercase text-ink-subtle transition-colors hover:text-brand"
            >
              <span>{dict.home.viewFullProfileCta}</span>
              <span
                aria-hidden="true"
                className="inline-block text-accent-ink transition-transform duration-300 group-hover:translate-x-1"
              >
                &#8594;
              </span>
            </Link>
          </div>

          <ol className="mt-5 divide-y divide-line border-t border-b border-line">
            {PROFILE.experience.map((exp, idx) => (
              <li
                key={`${exp.organization}-${exp.period.en}`}
                className="flex flex-col justify-between gap-1.5 py-4 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <div className="flex min-w-0 items-baseline gap-3.5">
                  <span className="type-writer shrink-0 text-xs text-accent-ink">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm type-wide-bold text-ink sm:text-base">
                      {exp.organization}
                    </p>
                    <p className="text-xs type-body text-ink-subtle sm:text-sm">
                      {exp.role[locale]}
                    </p>
                  </div>
                </div>
                <span className="type-writer shrink-0 pl-7 text-xs text-ink-subtle sm:pl-0 sm:text-right">
                  {exp.period[locale]}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills & Technical Capabilities Section */}
        <section
          aria-labelledby="home-skills-heading"
          className="mt-20 border-t-2 border-brand pt-8"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="home-skills-heading"
              className="text-xl uppercase type-wide-bold leading-none text-brand sm:text-[26px]"
            >
              {dict.home.skillsHeading}
            </h2>
            <span className="type-writer text-xs text-ink-subtle">
              {PROFILE.skillGroups.length} {locale === 'id' ? 'bidang utama' : 'core areas'}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE.skillGroups.map((group, idx) => (
              <div
                key={group.label.en}
                className="border-t border-line pt-4"
              >
                <div className="flex items-baseline gap-2">
                  <span className="type-writer text-[11px] text-accent-ink">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-sm type-wide-bold text-brand">
                    {group.label[locale]}
                  </h3>
                </div>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-line bg-chip px-2.5 py-0.5 text-xs type-body text-ink"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <SiteFooter className="mt-20" />
      </section>
    </div>
  );
}
