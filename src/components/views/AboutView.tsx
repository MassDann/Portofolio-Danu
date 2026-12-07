'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { PROFILE } from '@/content/profile';
import { usePortfolio } from '@/context/portfolio-context';

function RotatingBadge({ ringText }: { ringText: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-[152px] w-[152px] items-center justify-center rounded-full"
    >
      <svg
        viewBox="0 0 160 160"
        className="spin-badge absolute inset-0 h-full w-full text-ink"
      >
        <defs>
          <path
            id="about-badge-circle"
            d="M 80, 80 m -58, 0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="12.5"
          letterSpacing="1.6"
          className="type-body lowercase"
        >
          <textPath href="#about-badge-circle">{ringText}</textPath>
        </text>
      </svg>

      <div
        className="flex h-[84px] w-[84px] items-center justify-center rounded-full shadow-inner"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, #ebff8a 0%, #78ffd1 48%, #8fa8ff 100%)',
        }}
      >
        <span className="type-wide-bold text-sm uppercase text-[#606887]">DR</span>
      </div>
    </div>
  );
}

export function AboutView() {
  const { locale, dict, prefersReducedMotion } = usePortfolio();

  return (
    <section aria-labelledby="about-heading" className="min-h-dvh w-full">
      {/* Left editorial biography column */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[780px] px-6 pt-36 pb-24 sm:px-12 lg:ml-[15vw] lg:mr-[30vw] lg:px-0 lg:pt-56"
      >
        <h1
          id="about-heading"
          className="border-b-2 border-ink pb-3 text-4xl uppercase type-wide-bold leading-none text-ink sm:text-[48px]"
        >
          {dict.about.heading}
        </h1>

        <div className="mt-7 max-w-[600px] space-y-4 text-base leading-[1.65] type-body text-ink sm:text-[18px]">
          <p>{dict.about.introParagraph}</p>
          <p>{dict.about.detailParagraph}</p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-8 no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="group type-wide-medium inline-flex min-h-11 items-center gap-2 text-lg lowercase text-ink sm:text-[20px]"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-y-1"
            >
              &#8595;
            </span>
            <span>{dict.about.printResumeCta}</span>
          </button>

          <Link
            href="/contact"
            className="group type-wide-medium inline-flex min-h-11 items-center gap-2 text-lg lowercase text-ink sm:text-[20px]"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >
              &#8594;
            </span>
            <span>{dict.about.contactCta}</span>
          </Link>
        </div>

        <div className="mt-12 grid max-w-[680px] grid-cols-1 gap-8 border-t border-ink/50 pt-7 sm:grid-cols-2">
          <div>
            <h2 className="text-base uppercase type-wide-bold text-ink sm:text-[18px]">
              {dict.about.educationHeading}
            </h2>
            <ul className="mt-3 space-y-3 text-sm type-body text-ink sm:text-base">
              {PROFILE.education.map((edu) => (
                <li key={edu.institution}>
                  <p className="type-wide-medium">{edu.institution}</p>
                  <p className="text-ink-subtle">
                    {edu.level[locale]} &mdash; {edu.focus[locale]}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-base uppercase type-wide-bold text-ink sm:text-[18px]">
              {dict.about.disciplinesHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm type-body text-ink sm:text-base">
              {PROFILE.disciplines[locale].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Flush top-right duotone panel (rounded bottom-left 48px only) + rotating circular badge */}
      <aside
        aria-label={PROFILE.fullName}
        className="fixed top-0 right-0 z-10 hidden h-[64vh] w-[24vw] max-w-[360px] lg:block no-print"
      >
        <div
          className="relative h-full w-full overflow-hidden rounded-bl-[48px]"
          style={{
            background:
              'linear-gradient(155deg, #9db4ff 0%, #606887 58%, #3c425c 100%)',
          }}
        >
          <svg
            viewBox="0 0 360 600"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="h-full w-full opacity-90"
          >
            <circle cx="290" cy="120" r="150" fill="#ffb0c4" fillOpacity="0.45" />
            <circle cx="90" cy="480" r="185" fill="#78ffd1" fillOpacity="0.34" />
            <path
              d="M95 160 C95 100, 175 100, 175 160 V360 C175 430, 75 430, 75 360 C75 290, 175 290, 175 360"
              stroke="#f3f2f9"
              strokeOpacity="0.35"
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M225 410 V275 C225 225, 295 225, 295 275"
              stroke="#f3f2f9"
              strokeOpacity="0.3"
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
          </svg>

          <div className="absolute inset-x-8 bottom-8 text-right text-[#f3f2f9]">
            <p className="type-wide-bold text-xl uppercase tracking-tight">
              {PROFILE.nickname}
            </p>
            <p className="type-body text-xs opacity-85">{PROFILE.location[locale]}</p>
          </div>
        </div>

        <div className="pointer-events-none absolute top-24 left-0 -translate-x-1/2">
          <RotatingBadge ringText={dict.about.badgeRingText} />
        </div>
      </aside>
    </section>
  );
}
