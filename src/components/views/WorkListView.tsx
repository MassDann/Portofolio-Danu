'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  PROJECTS,
  type PortfolioProject,
  type ProjectFilterGroup,
} from '@/content/projects';
import { usePortfolio } from '@/context/portfolio-context';
import { ProjectArtwork } from '@/components/views/ProjectArtwork';
import { BackLink } from '@/components/shell/BackLink';

type FilterValue = 'all' | ProjectFilterGroup;

export function WorkListView() {
  const { locale, dict, prefersReducedMotion, setAccentOverride, openCertificatePreview } =
    usePortfolio();
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [selectedSlug, setSelectedSlug] = useState<string>(PROJECTS[0]?.slug ?? '');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.filterGroup === activeFilter);
  }, [activeFilter]);

  // Always keep a valid active showcase project so the left editorial panel is never empty
  const activeProject: PortfolioProject | undefined =
    filteredProjects.find((p) => p.slug === selectedSlug) ?? filteredProjects[0];

  const activateProject = (project: PortfolioProject) => {
    setSelectedSlug(project.slug);
    setAccentOverride({
      primary: project.accentHex,
      secondary: project.secondaryHex,
    });
  };

  const handleFilterChange = (nextFilter: FilterValue) => {
    setActiveFilter(nextFilter);
    const nextList =
      nextFilter === 'all'
        ? PROJECTS
        : PROJECTS.filter((project) => project.filterGroup === nextFilter);
    if (nextList[0]) {
      activateProject(nextList[0]);
    }
  };

  const filters: { key: FilterValue; label: string }[] = [
    { key: 'all', label: dict.work.filterAll },
    { key: 'web', label: dict.work.filterWeb },
    { key: 'research', label: dict.work.filterResearch },
    { key: 'infrastructure', label: dict.work.filterInfra },
  ];

  const activeCopy = activeProject?.copy[locale];

  return (
    <section aria-labelledby="work-heading" className="min-h-dvh w-full">
      {/* Left ALWAYS-ACTIVE Editorial Spec Showcase (flush bottom-left, rounded-tr-[48px]) */}
      {activeProject && activeCopy && (
        <aside
          aria-label={activeCopy.title}
          className="surface-card fixed bottom-0 left-0 top-[104px] z-20 hidden h-[calc(100dvh-104px)] w-[45vw] max-w-[650px] flex-col overflow-hidden rounded-tr-[48px] border-t-[1.5px] border-r-[1.5px] border-line bg-card lg:flex"
        >
          {/* Upper graphic spec poster */}
          <div className="h-[38%] w-full shrink-0 overflow-hidden">
            <ProjectArtwork
              project={activeProject}
              title={activeCopy.title}
              badge={activeCopy.credentialBadge}
              compact
            />
          </div>

          {/* Lower engineering dossier summary */}
          <div className="flex flex-1 flex-col justify-between gap-3 overflow-y-auto px-7 py-4 text-ink">
            <div className="space-y-2.5">
              <p className="text-sm leading-relaxed type-body text-ink sm:text-[15px]">
                {activeCopy.summary}
              </p>

              <ul className="space-y-1.5 text-xs leading-relaxed type-body text-ink-subtle sm:text-[13px]">
                {activeCopy.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line bg-chip px-2.5 py-0.5 text-[11px] type-body text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
              <Link
                href={`/work/${activeProject.slug}`}
                className="group type-wide-medium inline-flex min-h-10 items-center gap-2 text-base lowercase text-brand transition-colors hover:text-accent-ink"
              >
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                >
                  &#8594;
                </span>
                <span>{dict.work.readCaseStudyCta}</span>
              </Link>

              {activeProject.certificateId ? (
                <button
                  type="button"
                  onClick={() => openCertificatePreview(activeProject.certificateId!)}
                  className="type-wide-medium inline-flex min-h-10 items-center gap-1.5 text-sm lowercase text-ink-subtle underline underline-offset-4 transition-colors hover:text-ink"
                >
                  <span aria-hidden="true">&#8594;</span>
                  <span>{activeCopy.proofLabel ?? dict.about.viewCertificateLabel}</span>
                </button>
              ) : activeProject.liveUrl ? (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-wide-medium inline-flex min-h-10 items-center gap-1.5 text-sm lowercase text-ink-subtle underline underline-offset-4 transition-colors hover:text-ink"
                >
                  <span aria-hidden="true">&#8599;</span>
                  <span>{activeCopy.proofLabel ?? dict.work.liveLinkLabel}</span>
                </a>
              ) : null}
            </div>
          </div>
        </aside>
      )}

      {/* Right editorial index & filter rail */}
      <div className="px-6 pt-20 pb-24 sm:px-12 md:pt-24 lg:ml-[48vw] lg:mr-14 lg:px-0 lg:pt-[44px] xl:mr-[120px]">
        <BackLink href="/" label={dict.nav.backLabel} className="mb-3" />
        <div className="flex items-baseline justify-between border-b-2 border-brand pb-3">
          <h1
            id="work-heading"
            className="text-4xl uppercase type-wide-bold leading-none text-brand sm:text-[48px]"
          >
            {dict.work.heading}
          </h1>
          <span className="type-writer text-2xl text-accent-ink">
            {filteredProjects.length}
          </span>
        </div>

        <p className="mt-4 max-w-xl text-sm leading-relaxed type-body text-ink-subtle sm:text-[15px]">
          {dict.work.subtitle}
        </p>

        {/* Minimalist category filter strip */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-5 flex flex-wrap items-center gap-5 border-b border-line pb-3"
        >
          {filters.map((filter) => {
            const isCurrent = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                aria-pressed={isCurrent}
                onClick={() => handleFilterChange(filter.key)}
                className={`min-h-10 text-sm lowercase transition-all ${
                  isCurrent
                    ? 'type-wide-bold text-brand underline decoration-accent decoration-2 underline-offset-8'
                    : 'type-body text-ink-subtle hover:text-brand'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <p className="py-10 text-base text-ink-subtle">{dict.work.emptyState}</p>
        ) : (
          <ul className="divide-y divide-line border-b border-line">
            {filteredProjects.map((project, index) => {
              const localized = project.copy[locale];
              const isSelected = activeProject?.slug === project.slug;

              return (
                <motion.li
                  key={project.slug}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : 0.02 * index,
                    duration: 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => activateProject(project)}
                  onPointerEnter={() => activateProject(project)}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    onMouseEnter={() => activateProject(project)}
                    onPointerEnter={() => activateProject(project)}
                    onFocus={() => activateProject(project)}
                    className="group block py-6 text-ink"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="flex min-w-0 items-baseline gap-2.5 overflow-hidden">
                        <span className="type-writer text-xs text-ink-subtle">
                          {project.indexLabel}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`inline-block shrink-0 overflow-hidden transition-all duration-300 ease-out ${
                            isSelected
                              ? 'w-5 opacity-100'
                              : 'w-0 opacity-0 group-hover:w-5 group-hover:opacity-100'
                          }`}
                        >
                          &#8594;
                        </span>
                        <span className="truncate whitespace-nowrap text-xl lowercase type-wide-bold tracking-tight sm:text-[23px]">
                          {localized.title}
                        </span>
                      </span>

                      <span className="shrink-0 whitespace-nowrap text-right text-xs type-body text-ink-subtle sm:text-sm">
                        {localized.category}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 ps-6">
                      <span className="text-xs type-body text-ink-subtle">
                        {project.stack.slice(0, 4).join(' / ')}
                      </span>
                      <span className="type-writer text-xs text-ink-subtle">
                        {localized.credentialBadge}
                      </span>
                    </div>

                    {/* Mobile inline summary (since left showcase is desktop-only) */}
                    <p className="mt-2.5 ps-6 text-sm leading-relaxed type-body text-ink lg:hidden">
                      {localized.tagline}
                    </p>
                  </Link>
                </motion.li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
