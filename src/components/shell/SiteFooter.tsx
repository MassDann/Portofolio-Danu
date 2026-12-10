'use client';

import React, { useState } from 'react';
import { PROFILE } from '@/content/profile';
import { usePortfolio } from '@/context/portfolio-context';

export function SiteFooter({ className = '' }: { className?: string }) {
  const { locale, dict } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      className={`no-print w-full border-t-2 border-brand pt-10 pb-10 text-ink ${className}`}
    >
      {/* Balanced 2-column studio footer: direct email left, channels right */}
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div className="min-w-0">
          <p className="type-writer text-[11px] uppercase tracking-wider text-ink-subtle">
            {dict.nav.footerClosingLabel}
          </p>

          <a
            href={`mailto:${PROFILE.email}`}
            className="group mt-3 inline-flex max-w-full items-baseline gap-2 text-xl lowercase type-wide-bold tracking-tight break-all text-brand transition-opacity hover:opacity-80 sm:text-2xl lg:text-[28px]"
          >
            <span>{PROFILE.email.toLowerCase()}</span>
            <span
              aria-hidden="true"
              className="inline-block shrink-0 text-lg text-accent-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              &#8599;
            </span>
          </a>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className={`type-wide-medium inline-flex min-h-9 items-center rounded-full border px-3.5 text-xs lowercase transition-colors ${
                copied
                  ? 'border-[#0B4F3A] bg-[#0B4F3A] text-[#F8F6F0]'
                  : 'border-line bg-chip text-ink hover:border-accent'
              }`}
            >
              {copied ? dict.contact.copiedFeedback : dict.contact.copyEmailCta}
            </button>
            <a
              href={PROFILE.cvUrl}
              download="CV-Mochamad-Danu-Rizkyarto.pdf"
              className="type-wide-medium inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-card px-3.5 text-xs lowercase text-brand transition-colors hover:border-accent"
            >
              <span aria-hidden="true" className="text-accent-ink">&#8595;</span>
              <span>{dict.about.printResumeCta}</span>
            </a>
            <span className="type-writer text-[11px] text-ink-subtle">
              {PROFILE.location[locale]}
            </span>
          </div>
        </div>

        {/* Right-aligned social channels */}
        <div className="shrink-0 md:text-right">
          <p className="type-writer text-[11px] uppercase tracking-wider text-ink-subtle">
            {dict.nav.footerChannelsHeading}
          </p>
          <ul className="mt-3 space-y-2">
            {PROFILE.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-baseline gap-2 text-sm text-ink transition-opacity hover:opacity-75"
                >
                  <span className="type-wide-medium">
                    {social.label}
                  </span>
                  <span className="type-writer text-xs text-ink-subtle">
                    {social.handle}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-xs text-ink-subtle transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    &#8599;
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Minimal bottom copyright row */}
      <div className="mt-9 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-5">
        <p className="type-writer text-xs text-ink-subtle">
          &copy; 2026 {PROFILE.fullName}
        </p>
        <p className="type-writer text-xs text-ink-subtle">
          {dict.contact.timezoneLabel}
        </p>
      </div>
    </footer>
  );
}
