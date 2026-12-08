'use client';

import React from 'react';
import type { PortfolioProject } from '@/content/projects';

export function ProjectArtwork({
  project,
  title,
  showCenterTitle = true,
}: {
  project: PortfolioProject;
  title: string;
  showCenterTitle?: boolean;
}) {
  const palettes = {
    slate: {
      bg: '#666e8d',
      blobA: '#78ffd1',
      blobB: '#ffaec4',
      blobC: '#9db4ff',
      titleColor: '#f3f2f9',
    },
    teal: {
      bg: '#4db6ac',
      blobA: '#f3f2f9',
      blobB: '#b9f6e8',
      blobC: '#2b8a82',
      titleColor: '#4db6ac',
    },
    periwinkle: {
      bg: '#7d92e8',
      blobA: '#f3f2f9',
      blobB: '#ffd0e2',
      blobC: '#586bc4',
      titleColor: '#606887',
    },
    coral: {
      bg: '#ef8f9f',
      blobA: '#f8ffb0',
      blobB: '#f3f2f9',
      blobC: '#d76b80',
      titleColor: '#606887',
    },
  } as const;

  const p = palettes[project.artworkTheme];

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden select-none"
      style={{ backgroundColor: p.bg }}
    >
      <svg
        viewBox="0 0 800 640"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id={`grad-a-${project.slug}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={p.blobA} stopOpacity="0.95" />
            <stop offset="100%" stopColor={p.blobB} stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id={`grad-b-${project.slug}`} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={p.blobC} stopOpacity="0.88" />
            <stop offset="100%" stopColor={p.blobA} stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {project.artworkTheme === 'slate' ? (
          <>
            <circle cx="370" cy="145" r="44" fill={`url(#grad-a-${project.slug})`} />
            <path
              d="M170 250 C240 165, 345 340, 445 275"
              stroke={`url(#grad-a-${project.slug})`}
              strokeWidth="62"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M465 110 C455 245, 610 255, 620 155"
              stroke="#ffd4a8"
              strokeWidth="62"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M210 475 C235 375, 355 385, 365 510"
              stroke="#d6b4ff"
              strokeWidth="62"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M450 415 C425 535, 615 555, 610 405"
              stroke={`url(#grad-b-${project.slug})`}
              strokeWidth="64"
              strokeLinecap="round"
              fill="none"
            />
          </>
        ) : (
          <>
            <circle cx="95" cy="140" r="145" fill={p.blobB} fillOpacity="0.28" />
            <circle cx="145" cy="590" r="175" fill={p.blobB} fillOpacity="0.24" />
            <circle cx="760" cy="270" r="150" fill={p.blobB} fillOpacity="0.22" />
            <path
              d="M400 135 C525 130, 600 225, 585 335 C570 450, 480 515, 375 505 C265 495, 200 410, 215 300 C230 190, 305 140, 400 135 Z"
              fill={p.blobA}
              fillOpacity="0.94"
            />
          </>
        )}
      </svg>

      {showCenterTitle && (
        <span
          className="relative z-10 max-w-[54%] px-4 text-center text-2xl uppercase type-wide-bold leading-tight tracking-tight sm:text-3xl"
          style={{
            color:
              project.artworkTheme === 'slate' ? 'rgba(243,242,249,0.9)' : p.titleColor,
          }}
        >
          {title}
        </span>
      )}
    </div>
  );
}
