'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { PROFILE } from '@/content/profile';
import { usePortfolio } from '@/context/portfolio-context';
import { BackLink } from '@/components/shell/BackLink';
import { SiteFooter } from '@/components/shell/SiteFooter';
import { LanyardCard } from '@/components/views/LanyardCard';

export function AboutView() {
  const { locale, dict, prefersReducedMotion, openCertificatePreview } = usePortfolio();

  return (
    <section aria-labelledby="about-heading" className="min-h-dvh w-full">
      {/* Left editorial CV column */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[780px] px-6 pt-20 pb-28 sm:px-12 md:pt-24 lg:ml-[max(14vw,176px)] lg:mr-[30vw] lg:px-0 lg:pt-[44px]"
      >
        <BackLink href="/" label={dict.nav.backLabel} className="mb-3" />
        <LanyardCard variant="mobile" />
        <h1
          id="about-heading"
          className="border-b-2 border-brand pb-3 text-4xl uppercase type-wide-bold leading-none text-brand sm:text-[48px]"
        >
          {dict.about.heading}
        </h1>

        <div className="mt-7 max-w-[660px] space-y-4 text-base leading-[1.65] type-body text-ink sm:text-[18px]">
          <p>{dict.about.introParagraph}</p>
          <p>{dict.about.detailParagraph}</p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-6 no-print">
          <a
            href={PROFILE.cvUrl}
            download="CV-Mochamad-Danu-Rizkyarto.pdf"
            className="group type-wide-medium inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0B4F3A] px-5 py-2.5 text-sm lowercase text-[#F8F6F0] transition-opacity hover:opacity-90 sm:text-base"
          >
            <span
              aria-hidden="true"
              className="inline-block text-accent transition-transform duration-300 group-hover:translate-y-0.5"
            >
              &#8595;
            </span>
            <span>{dict.about.printResumeCta}</span>
          </a>

          <Link
            href="/contact"
            className="group type-wide-medium inline-flex min-h-11 items-center gap-2 text-base lowercase text-ink transition-colors hover:text-brand sm:text-lg"
          >
            <span
              aria-hidden="true"
              className="inline-block text-accent-ink transition-transform duration-300 group-hover:translate-x-1"
            >
              &#8594;
            </span>
            <span>{dict.about.contactCta}</span>
          </Link>
        </div>

        {/* Professional Experience */}
        <div className="mt-14 border-t-[1.5px] border-line pt-7">
          <h2 className="text-lg uppercase type-wide-bold text-brand sm:text-[20px]">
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
        <div className="mt-12 grid grid-cols-1 gap-10 border-t-[1.5px] border-line pt-7 sm:grid-cols-2">
          <div>
            <h2 className="text-lg uppercase type-wide-bold text-brand sm:text-[20px]">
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
            <h2 className="text-lg uppercase type-wide-bold text-brand sm:text-[20px]">
              {dict.about.skillsHeading}
            </h2>
            <dl className="mt-4 space-y-4 text-sm type-body text-ink sm:text-[15px]">
              {PROFILE.skillGroups.map((group) => (
                <div key={group.label.en}>
                  <dt className="type-wide-bold text-ink">{group.label[locale]}</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-line bg-chip px-2.5 py-0.5 text-xs text-ink"
                      >
                        {skill}
                      </span>
                    ))}
                  </dd>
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
        <div className="mt-12 grid grid-cols-1 gap-10 border-t-[1.5px] border-line pt-7 sm:grid-cols-2">
          <div className="min-w-0">
            <h2 className="text-lg uppercase type-wide-bold text-brand sm:text-[20px]">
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
                    className="type-wide-medium mt-1.5 inline-flex min-h-10 items-center gap-1.5 text-sm lowercase underline underline-offset-4 transition-opacity hover:opacity-75"
                  >
                    <span aria-hidden="true">&#8599;</span>
                    <span>{dict.about.viewCertificateLabel}</span>
                  </a>
                </li>
              ))}
            </ul>

            <h2 className="mt-8 text-lg uppercase type-wide-bold text-brand sm:text-[20px]">
              {dict.about.leadershipHeading}
            </h2>
            <ul className="mt-3 space-y-4 text-sm leading-relaxed type-body text-ink sm:text-[15px]">
              {PROFILE.leadership.map((org) => (
                <li key={org.organization}>
                  <p className="type-wide-bold">{org.organization}</p>
                  <p className="type-writer text-xs text-ink-subtle">
                    {org.role[locale]} · {org.period[locale]}
                  </p>
                  <p className="mt-1 text-ink-subtle">{org.summary[locale]}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg uppercase type-wide-bold text-brand sm:text-[20px]">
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
                  {item.certificateId && (
                    <button
                      type="button"
                      onClick={() => openCertificatePreview(item.certificateId!)}
                      className="type-wide-medium mt-1.5 inline-flex min-h-10 items-center gap-1.5 text-sm lowercase underline underline-offset-4 transition-opacity hover:opacity-75"
                    >
                      <span aria-hidden="true">&#8594;</span>
                      <span>{dict.about.viewCertificateLabel}</span>
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Verified Certifications & Credentials Ledger (Preview-Only Local Assets) */}
        <div className="mt-14 border-t-[1.5px] border-line pt-7">
          <div className="flex items-baseline justify-between gap-4 border-b-[1.5px] border-brand pb-3">
            <h2 className="text-lg uppercase type-wide-bold text-brand sm:text-[20px]">
              {dict.about.certificationsHeading}
            </h2>
            <span className="type-writer text-sm text-accent-ink">
              {PROFILE.certifications.length}
            </span>
          </div>

          <ul className="divide-y divide-line border-b border-line">
            {PROFILE.certifications.map((cert) => (
              <li key={cert.id}>
                <button
                  type="button"
                  onClick={() => openCertificatePreview(cert.id)}
                  className="group flex w-full flex-col justify-between gap-2 py-4 text-left text-ink transition-opacity hover:opacity-80 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <div className="min-w-0">
                    <p className="text-sm type-wide-bold leading-snug text-ink sm:text-[15px]">
                      {cert.title[locale]}
                    </p>
                    <p className="mt-0.5 text-xs type-body text-ink-subtle sm:text-sm">
                      {cert.issuer} ({cert.credentialNote[locale]})
                    </p>
                  </div>

                  <div className="flex shrink-0 items-baseline gap-3 sm:text-right">
                    <span className="type-writer text-xs text-ink-subtle">
                      {cert.date[locale]}
                    </span>
                    <span className="type-wide-medium text-xs lowercase underline underline-offset-4">
                      {dict.about.viewCertificateLabel}
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <SiteFooter className="mt-16" />
      </motion.div>

      <LanyardCard variant="desktop" />
    </section>
  );
}
