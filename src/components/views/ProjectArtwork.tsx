'use client';

import React from 'react';
import type { PortfolioProject } from '@/content/projects';

export function ProjectArtwork({
  project,
  title,
  badge,
  showCenterTitle = true,
  compact = false,
}: {
  project: PortfolioProject;
  title: string;
  badge?: string;
  showCenterTitle?: boolean;
  compact?: boolean;
}) {
  const palettes = {
    slate: {
      bg: '#0E4D3C',
      accentA: '#E8A33D',
      accentB: '#DCE8DD',
      ink: '#F7F3EA',
      subtle: 'rgba(247, 243, 234, 0.74)',
      stroke: 'rgba(247, 243, 234, 0.22)',
    },
    teal: {
      bg: '#143D31',
      accentA: '#E8A33D',
      accentB: '#DCE8DD',
      ink: '#F7F3EA',
      subtle: 'rgba(247, 243, 234, 0.74)',
      stroke: 'rgba(247, 243, 234, 0.22)',
    },
    periwinkle: {
      bg: '#17231E',
      accentA: '#E8A33D',
      accentB: '#DCE8DD',
      ink: '#F7F3EA',
      subtle: 'rgba(247, 243, 234, 0.74)',
      stroke: 'rgba(247, 243, 234, 0.22)',
    },
    coral: {
      bg: '#1A4436',
      accentA: '#E8A33D',
      accentB: '#F7F3EA',
      ink: '#F7F3EA',
      subtle: 'rgba(247, 243, 234, 0.76)',
      stroke: 'rgba(247, 243, 234, 0.22)',
    },
  } as const;

  const p = palettes[project.artworkTheme];

  if (project.previewImage) {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0F1713] select-none"
        style={{
          padding: compact ? '16px 20px' : '28px 36px',
        }}
      >
        {/* Real project screenshot */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.previewImage}
          alt={title}
          draggable={false}
          style={
            project.previewPosition
              ? { objectPosition: project.previewPosition }
              : undefined
          }
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {/* Subtle editorial scrim for crisp badge/title legibility without hiding the UI */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0F1713]/55 via-transparent to-[#0F1713]/70"
        />

        {/* Top row: project index & credential stamp */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <span className="type-writer rounded-full border border-[#F7F3EA]/25 bg-[#0F1713]/70 px-2.5 py-0.5 text-xs text-[#F7F3EA] backdrop-blur-xs">
            {project.indexLabel} / {project.year}
          </span>
          {badge && (
            <span className="rounded-full border border-[#F7F3EA]/25 bg-[#0F1713]/70 px-3 py-0.5 text-[10px] uppercase tracking-wider type-body text-[#F7F3EA] backdrop-blur-xs">
              {badge}
            </span>
          )}
        </div>

        {/* Bottom display headline (shown only on full hero cover so compact cards stay clean) */}
        {showCenterTitle && !compact && (
          <div className="relative z-10 max-w-[85%]">
            <p className="uppercase type-wide-bold text-3xl leading-[1.08] tracking-tight text-[#F7F3EA] drop-shadow-sm sm:text-5xl">
              {title}
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden select-none"
      style={{
        backgroundColor: p.bg,
        color: p.ink,
        padding: compact ? '24px 28px' : '36px 44px',
      }}
    >
      {/* Subtle architectural schematic graphic unique to each project discipline */}
      <svg
        viewBox="0 0 800 480"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      >
        <defs>
          <radialGradient id={`glow-${project.slug}`} cx="78%" cy="24%" r="58%">
            <stop offset="0%" stopColor={p.accentA} stopOpacity="0.34" />
            <stop offset="100%" stopColor={p.bg} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="480" fill={`url(#glow-${project.slug})`} />

        {project.filterGroup === 'web' && project.artworkTheme === 'slate' && (
          <g stroke={p.stroke} strokeWidth="2" fill="none">
            <rect x="440" y="64" width="290" height="190" rx="22" />
            <line x1="440" y1="112" x2="730" y2="112" />
            <circle cx="470" cy="88" r="6" fill={p.accentA} stroke="none" />
            <circle cx="492" cy="88" r="6" fill={p.accentB} stroke="none" />
            <rect x="468" y="138" width="110" height="84" rx="12" stroke={p.accentA} />
            <rect x="596" y="138" width="106" height="36" rx="10" />
            <rect x="596" y="186" width="106" height="36" rx="10" />
            <path d="M510 290 C560 360, 680 360, 740 280" stroke={p.accentA} strokeWidth="14" strokeLinecap="round" opacity="0.45" />
          </g>
        )}

        {project.filterGroup === 'web' && project.artworkTheme === 'teal' && (
          <g stroke={p.stroke} strokeWidth="2" fill="none">
            <circle cx="615" cy="215" r="132" />
            <circle cx="615" cy="215" r="88" stroke={p.accentA} strokeDasharray="10 10" />
            <path d="M560 215 A55 55 0 1 1 670 215" stroke={p.accentA} strokeWidth="18" strokeLinecap="round" opacity="0.55" />
            <circle cx="615" cy="215" r="22" fill={p.accentB} stroke="none" opacity="0.85" />
          </g>
        )}

        {project.filterGroup === 'research' && (
          <g stroke={p.stroke} strokeWidth="2" fill="none">
            <line x1="450" y1="320" x2="740" y2="320" />
            <line x1="450" y1="90" x2="450" y2="320" />
            <path d="M465 290 Q540 230 605 180 T730 108" stroke={p.accentA} strokeWidth="5" strokeLinecap="round" />
            <circle cx="495" cy="265" r="8" fill={p.accentB} stroke="none" />
            <circle cx="555" cy="218" r="9" fill={p.accentA} stroke="none" />
            <circle cx="620" cy="175" r="8" fill={p.accentB} stroke="none" />
            <circle cx="690" cy="128" r="10" fill={p.accentA} stroke="none" />
          </g>
        )}

        {project.filterGroup === 'infrastructure' && (
          <g stroke={p.stroke} strokeWidth="2" fill="none">
            <rect x="465" y="72" width="240" height="58" rx="12" />
            <rect x="465" y="148" width="240" height="58" rx="12" />
            <rect x="465" y="224" width="240" height="58" rx="12" />
            <circle cx="496" cy="101" r="6" fill={p.accentA} stroke="none" />
            <circle cx="496" cy="177" r="6" fill={p.accentA} stroke="none" />
            <circle cx="496" cy="253" r="6" fill={p.accentB} stroke="none" />
            <line x1="525" y1="101" x2="675" y2="101" stroke={p.accentA} strokeWidth="4" strokeLinecap="round" opacity="0.65" />
            <line x1="525" y1="177" x2="640" y2="177" stroke={p.accentB} strokeWidth="4" strokeLinecap="round" opacity="0.65" />
            <line x1="525" y1="253" x2="665" y2="253" stroke={p.accentA} strokeWidth="4" strokeLinecap="round" opacity="0.65" />
          </g>
        )}
      </svg>

      {/* Top row: project index & credential stamp */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="type-writer text-sm" style={{ color: p.subtle }}>
          {project.indexLabel} / {project.year}
        </span>
        {badge && (
          <span
            className="rounded-full border px-3 py-1 text-[11px] uppercase tracking-wider type-body"
            style={{
              borderColor: p.stroke,
              backgroundColor: 'rgba(20, 26, 22, 0.22)',
              color: p.ink,
            }}
          >
            {badge}
          </span>
        )}
      </div>

      {/* Bottom display headline */}
      {showCenterTitle && (
        <div className="relative z-10 max-w-[85%]">
          <p
            className={`uppercase type-wide-bold leading-[1.08] tracking-tight ${
              compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-5xl'
            }`}
          >
            {title}
          </p>
        </div>
      )}
    </div>
  );
}
