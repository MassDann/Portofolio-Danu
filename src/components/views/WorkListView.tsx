'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { PROJECTS, type PortfolioProject } from '@/content/projects';
import { usePortfolio } from '@/context/portfolio-context';
import { ProjectArtwork } from '@/components/views/ProjectArtwork';

export function WorkListView() {
  const { locale, dict, prefersReducedMotion, setAccentOverride } = usePortfolio();
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const handleEnterProject = (project: PortfolioProject) => {
    setHoveredSlug(project.slug);
    setAccentOverride({
      primary: project.accentHex,
      secondary: project.secondaryHex,
    });
  };

  const handleLeaveList = () => {
    setHoveredSlug(null);
    setAccentOverride(null);
  };

  return (
    <section
      aria-labelledby="work-heading"
      onMouseLeave={handleLeaveList}
      className="min-h-dvh w-full"
    >
      {/* Left flush bottom-left cover preview (rounded top-right 48px only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 top-[210px] z-20 hidden h-[calc(100dvh-210px)] w-[46vw] max-w-[680px] overflow-hidden rounded-tr-[48px] lg:block"
      >
        {PROJECTS.map((project) => {
          const isActive = hoveredSlug === project.slug;
          return (
            <div
              key={project.slug}
              className="absolute inset-0 h-full w-full transition-all duration-400 ease-out"
              style={{
                opacity: isActive ? 1 : 0,
                transform: isActive ? 'scale(1)' : 'scale(1.04)',
              }}
            >
              <ProjectArtwork
                project={project}
                title={project.copy[locale].title}
              />
            </div>
          );
        })}
      </div>

      {/* Right editorial project index */}
      <div className="px-6 pt-36 pb-24 sm:px-12 lg:ml-[49vw] lg:mr-16 lg:px-0 lg:pt-56 xl:mr-[132px]">
        <div className="flex items-baseline justify-between border-b-2 border-ink pb-3">
          <h1
            id="work-heading"
            className="text-4xl uppercase type-wide-bold leading-none text-ink sm:text-[48px]"
          >
            {dict.work.heading}
          </h1>
          <span className="type-writer text-2xl text-ink">{PROJECTS.length}</span>
        </div>

        {PROJECTS.length === 0 ? (
          <p className="py-10 text-base text-ink-subtle">{dict.work.emptyState}</p>
        ) : (
          <ul className="divide-y-[1.5px] divide-ink border-b-[1.5px] border-ink">
            {PROJECTS.map((project, index) => {
              const localized = project.copy[locale];
              return (
                <motion.li
                  key={project.slug}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : 0.05 * index,
                    duration: 0.38,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => handleEnterProject(project)}
                  onPointerEnter={() => handleEnterProject(project)}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    onMouseEnter={() => handleEnterProject(project)}
                    onPointerEnter={() => handleEnterProject(project)}
                    onFocus={() => handleEnterProject(project)}
                    className="group flex items-baseline justify-between gap-4 py-6 text-ink"
                  >
                    <span className="flex min-w-0 items-baseline overflow-hidden">
                      <span
                        aria-hidden="true"
                        className="inline-block w-0 shrink-0 overflow-hidden pr-0 opacity-0 transition-all duration-300 ease-out group-hover:w-7 group-hover:pr-2 group-hover:opacity-100 group-focus-visible:w-7 group-focus-visible:pr-2 group-focus-visible:opacity-100"
                      >
                        &#8594;
                      </span>
                      <span className="truncate whitespace-nowrap text-lg lowercase type-wide-bold tracking-tight sm:text-[22px]">
                        {localized.title}
                      </span>
                    </span>

                    <span className="shrink-0 whitespace-nowrap text-right text-sm type-body text-ink sm:text-[15px]">
                      {localized.category}
                    </span>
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
