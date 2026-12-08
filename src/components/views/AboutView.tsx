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
          fontSize="12.2"
          letterSpacing="1.4"
          className="type-body lowercase"
        >
          <textPath href="#about-badge-circle">{ringText}</textPath>
        </text>
      </svg>

      <div
        className="flex h-[84px] w-[84px] items-center justify-center rounded-full shadow-inner"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, #e3e87d 0%, #86be9e 52%, #94a8b8 100%)',
        }}
      >
        <span className="type-wide-bold text-sm uppercase text-[#334139]">DR</span>
      </div>
    </div>
  );
}

export function AboutView() {
  const { locale, dict, prefersReducedMotion } = usePortfolio();

  return (
    <section aria-labelledby="about-heading" className="min-h-dvh w-full">
      {/* Left editorial CV column */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[780px] px-6 pt-36 pb-28 sm:px-12 lg:ml-[14vw] lg:mr-[30vw] lg:px-0 lg:pt-52"
      >
        <h1
          id="about-heading"
          className="border-b-2 border-ink pb-3 text-4xl uppercase type-wide-bold leading-none text-ink sm:text-[48px]"
        >
          {dict.about.heading}
        </h1>

        <div className="mt-7 max-w-[660px] space-y-4 text-base leading-[1.65] type-body text-ink sm:text-[18px]">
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

        {/* Professional Experience */}
        <div className="mt-14 border-t-[1.5px] border-ink pt-7">
          <h2 className="text-lg uppercase type-wide-bold text-ink sm:text-[20px]">
            {dict.about.experienceHeading}
          </h2>
          <ol className="mt-5 space-y-7">
            {PROFILE.experience.map((exp) => (
              <li key={`${exp.organization}-${exp.period.en}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base type-wide-bold text-ink sm:text-lg">
                    {exp.organization}
                  </h3>
                  <span className="type-writer text-xs text-ink-subtle sm:text-sm">
                    {exp.period[locale]}
                  </span>
                </div>
                <p className="mt-0.5 text-sm type-wide-medium text-ink-subtle sm:text-base">
                  {exp.role[locale]}
                </p>
                <ul className="mt-2.5 list-disc space-y-1.5 ps-5 text-sm leading-relaxed type-body text-ink sm:text-[15px]">
                  {exp.highlights[locale].map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        {/* Education & Technical Skills */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-t-[1.5px] border-ink pt-7 sm:grid-cols-2">
          <div>
            <h2 className="text-lg uppercase type-wide-bold text-ink sm:text-[20px]">
              {dict.about.educationHeading}
            </h2>
            <ul className="mt-4 space-y-5 text-sm type-body text-ink sm:text-[15px]">
              {PROFILE.education.map((edu) => (
                <li key={edu.institution}>
                  <p className="type-wide-bold">{edu.institution}</p>
                  <p className="type-writer text-xs text-ink-subtle">
                    {edu.period[locale]}
                  </p>
                  <p className="mt-1">{edu.degree[locale]}</p>
                  <p className="text-ink-subtle">{edu.detail[locale]}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg uppercase type-wide-bold text-ink sm:text-[20px]">
              {dict.about.skillsHeading}
            </h2>
            <dl className="mt-4 space-y-4 text-sm type-body text-ink sm:text-[15px]">
              {PROFILE.skillGroups.map((group) => (
                <div key={group.label.en}>
                  <dt className="type-wide-bold text-ink">{group.label[locale]}</dt>
                  <dd className="mt-1 text-ink-subtle">{group.items.join(', ')}</dd>
                </div>
              ))}
              <div>
                <dt className="type-wide-bold text-ink">
                  {dict.about.languagesHeading}
                </dt>
                <dd className="mt-1 text-ink-subtle">{PROFILE.languages[locale]}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Publications, Achievements & Leadership */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-t-[1.5px] border-ink pt-7 sm:grid-cols-2">
          <div>
            <h2 className="text-lg uppercase type-wide-bold text-ink sm:text-[20px]">
              {dict.about.publicationsHeading}
            </h2>
            <ul className="mt-4 space-y-4 text-sm leading-relaxed type-body text-ink sm:text-[15px]">
              {PROFILE.publications.map((pub) => (
                <li key={pub.doiUrl}>
                  <p>{pub.citation}</p>
                  <a
                    href={pub.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-wide-medium mt-1.5 inline-flex items-center gap-1 text-sm underline underline-offset-4"
                  >
                    <span aria-hidden="true">&#8599;</span>
                    <span>{pub.doiUrl.replace(/^https?:\/\//, '')}</span>
                  </a>
                </li>
              ))}
            </ul>

            <h2 className="mt-8 text-lg uppercase type-wide-bold text-ink sm:text-[20px]">
              {dict.about.leadershipHeading}
            </h2>
            <ul className="mt-3 space-y-4 text-sm leading-relaxed type-body text-ink sm:text-[15px]">
              {PROFILE.leadership.map((org) => (
                <li key={org.organization}>
                  <p className="type-wide-bold">{org.organization}</p>
                  <p className="type-writer text-xs text-ink-subtle">
                    {org.role[locale]} &mdash; {org.period[locale]}
                  </p>
                  <p className="mt-1 text-ink-subtle">{org.summary[locale]}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg uppercase type-wide-bold text-ink sm:text-[20px]">
              {dict.about.achievementsHeading}
            </h2>
            <ul className="mt-4 space-y-4 text-sm leading-relaxed type-body text-ink sm:text-[15px]">
              {PROFILE.achievements.map((item) => (
                <li key={item.title.en}>
                  <p className="type-wide-bold">{item.title[locale]}</p>
                  <p className="type-writer text-xs text-ink-subtle">
                    {item.period[locale]}
                  </p>
                  <p className="mt-1 text-ink-subtle">{item.detail[locale]}</p>
                  {item.credentialUrl && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="type-wide-medium mt-1.5 inline-flex items-center gap-1 text-sm lowercase underline underline-offset-4"
                    >
                      <span aria-hidden="true">&#8599;</span>
                      <span>{dict.about.viewCertificateLabel}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Verified Certifications & Credentials Ledger (Google Drive) */}
        <div className="mt-14 border-t-[1.5px] border-ink pt-7">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b-[1.5px] border-ink pb-3">
            <div className="flex items-baseline gap-3">
              <h2 className="text-lg uppercase type-wide-bold text-ink sm:text-[20px]">
                {dict.about.certificationsHeading}
              </h2>
              <span className="type-writer text-sm text-ink-subtle">
                {PROFILE.certifications.length}
              </span>
            </div>

            <a
              href={PROFILE.certificationsFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="type-wide-medium inline-flex min-h-10 items-center gap-1.5 text-sm lowercase text-ink underline underline-offset-4 transition-opacity hover:opacity-75 no-print"
            >
              <span aria-hidden="true">&#8599;</span>
              <span>{dict.about.openDriveFolderCta}</span>
            </a>
          </div>

          <ul className="divide-y divide-ink/45 border-b border-ink/45">
            {PROFILE.certifications.map((cert) => (
              <li key={cert.id}>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between gap-2 py-4 text-ink transition-opacity hover:opacity-80 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <div className="min-w-0">
                    <p className="text-sm type-wide-bold leading-snug text-ink sm:text-[15px]">
                      {cert.title[locale]}
                    </p>
                    <p className="mt-0.5 text-xs type-body text-ink-subtle sm:text-sm">
                      {cert.issuer} &mdash; {cert.credentialNote[locale]}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-baseline gap-3 sm:text-right">
                    <span className="type-writer text-xs text-ink-subtle">
                      {cert.date[locale]}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      &#8599;
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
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
              'linear-gradient(155deg, #86be9e 0%, #44594d 58%, #28362e 100%)',
          }}
        >
          <svg
            viewBox="0 0 360 600"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="h-full w-full opacity-90"
          >
            <circle cx="290" cy="120" r="150" fill="#ec8a68" fillOpacity="0.42" />
            <circle cx="90" cy="480" r="185" fill="#e3e87d" fillOpacity="0.3" />
            <path
              d="M95 160 C95 100, 175 100, 175 160 V360 C175 430, 75 430, 75 360 C75 290, 175 290, 175 360"
              stroke="#f0f2ec"
              strokeOpacity="0.35"
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M225 410 V275 C225 225, 295 225, 295 275"
              stroke="#f0f2ec"
              strokeOpacity="0.3"
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
          </svg>

          <div className="absolute inset-x-8 bottom-8 text-right text-[#f0f2ec]">
            <p className="type-wide-bold text-xl uppercase tracking-tight">
              {PROFILE.displayName}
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
