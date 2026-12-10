'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import type { PortfolioProject } from '@/content/projects';
import { usePortfolio } from '@/context/portfolio-context';
import { ProjectArtwork } from '@/components/views/ProjectArtwork';
import { BackLink } from '@/components/shell/BackLink';
import { SiteFooter } from '@/components/shell/SiteFooter';

export function ProjectDetailView({
  project,
  nextProject,
}: {
  project: PortfolioProject;
  nextProject?: PortfolioProject;
}) {
  const { locale, dict, prefersReducedMotion, setAccentOverride, openCertificatePreview } =
    usePortfolio();
  const localized = project.copy[locale];

  useEffect(() => {
    setAccentOverride({
      primary: project.accentHex,
      secondary: project.secondaryHex,
    });
    return () => setAccentOverride(null);
  }, [project, setAccentOverride]);

  return (
    <article
      aria-labelledby="project-title"
      className="mx-auto w-full max-w-[960px] px-6 pb-28 sm:px-12 lg:px-0"
    >
      {/* Top flush hero cover rounded ONLY on bottom two corners (48px) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="h-[320px] w-full overflow-hidden rounded-b-[48px] sm:h-[440px] md:h-[520px]"
      >
        <ProjectArtwork
          project={project}
          title={localized.title}
          badge={localized.credentialBadge}
        />
      </motion.div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.04, duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="mt-7"
      >
        <BackLink href="/work" label={dict.work.backToWork} className="mb-3" />
        <h1
          id="project-title"
          className="border-b-2 border-brand pb-3 text-3xl uppercase type-wide-bold leading-none text-brand sm:text-[48px]"
        >
          {localized.title}
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2">
          {/* Left metadata table */}
          <dl className="space-y-4">
            <div className="grid grid-cols-[140px_1fr] items-baseline gap-4">
              <dt className="text-base uppercase type-wide-bold text-ink sm:text-[18px]">
                {dict.work.categoryLabel}
              </dt>
              <dd className="text-base type-body text-ink">{localized.category}</dd>
            </div>

            <div className="grid grid-cols-[140px_1fr] items-baseline gap-4">
              <dt className="text-base uppercase type-wide-bold text-ink sm:text-[18px]">
                {dict.work.yearLabel}
              </dt>
              <dd className="text-base type-body text-ink">{project.year}</dd>
            </div>

            <div className="grid grid-cols-[140px_1fr] items-baseline gap-4">
              <dt className="text-base uppercase type-wide-bold text-ink sm:text-[18px]">
                {dict.work.roleLabel}
              </dt>
              <dd className="text-base type-body text-ink">{localized.role}</dd>
            </div>

            <div className="grid grid-cols-[140px_1fr] items-baseline gap-4">
              <dt className="text-base uppercase type-wide-bold text-ink sm:text-[18px]">
                {dict.work.stackLabel}
              </dt>
              <dd className="space-y-0.5 text-base type-body text-ink">
                {project.stack.map((tech) => (
                  <span key={tech} className="block">
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          {/* Right editorial description */}
          <div className="space-y-6 text-base leading-[1.65] type-body text-ink">
            <p>{localized.summary}</p>
            <div>
              <h2 className="mb-1.5 text-sm uppercase type-wide-bold text-ink">
                {dict.work.challengeLabel}
              </h2>
              <p>{localized.challenge}</p>
            </div>
            <div>
              <h2 className="mb-1.5 text-sm uppercase type-wide-bold text-ink">
                {dict.work.outcomeLabel}
              </h2>
              <p>{localized.outcome}</p>
            </div>

            {(project.certificateId || project.liveUrl || project.repoUrl) && (
              <div className="flex flex-wrap gap-6 pt-2">
                {project.certificateId && (
                  <button
                    type="button"
                    onClick={() => openCertificatePreview(project.certificateId!)}
                    className="type-wide-medium inline-flex min-h-11 items-center gap-1.5 text-lg lowercase underline underline-offset-4 transition-opacity hover:opacity-75"
                  >
                    <span aria-hidden="true">&#8594;</span>
                    <span>{localized.proofLabel ?? dict.about.viewCertificateLabel}</span>
                  </button>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-wide-medium inline-flex min-h-11 items-center gap-1.5 text-lg lowercase"
                  >
                    <span aria-hidden="true">&#8599;</span>
                    <span>{localized.proofLabel ?? dict.work.liveLinkLabel}</span>
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-wide-medium inline-flex min-h-11 items-center gap-1.5 text-lg lowercase"
                  >
                    <span aria-hidden="true">&#8599;</span>
                    <span>{dict.work.repoLinkLabel}</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom navigation row */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t-2 border-line pt-6 text-ink">
          <Link
            href="/work"
            className="group type-wide-medium inline-flex min-h-11 items-center gap-2 text-lg lowercase"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:-translate-x-1"
            >
              &#8592;
            </span>
            <span>{dict.work.backToWork}</span>
          </Link>

          {nextProject && (
            <Link
              href={`/work/${nextProject.slug}`}
              className="group inline-flex min-h-11 items-baseline gap-3"
            >
              <span className="type-wide-medium text-lg lowercase">
                <span
                  aria-hidden="true"
                  className="mr-1.5 inline-block transition-transform duration-300 group-hover:translate-x-1"
                >
                  &#8594;
                </span>
                {dict.work.nextProjectLabel}
              </span>
              <span className="text-xl lowercase type-wide-bold">
                {nextProject.copy[locale].title}
              </span>
            </Link>
          )}
        </div>

        <SiteFooter className="mt-16" />
      </motion.div>
    </article>
  );
}
