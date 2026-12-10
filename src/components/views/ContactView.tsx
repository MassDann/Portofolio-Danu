'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { PROFILE } from '@/content/profile';
import { usePortfolio } from '@/context/portfolio-context';
import { BackLink } from '@/components/shell/BackLink';
import { SiteFooter } from '@/components/shell/SiteFooter';

export function ContactView() {
  const { dict, prefersReducedMotion } = usePortfolio();
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 2600);
    } catch {
      setCopyState('failed');
      window.setTimeout(() => setCopyState('idle'), 3000);
    }
  };

  return (
    <section
      aria-labelledby="contact-heading"
      className="mx-auto min-h-dvh w-full max-w-[920px] px-6 pt-20 pb-24 sm:px-12 md:pt-24 lg:px-0 lg:pt-28 xl:pt-[44px]"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <BackLink href="/" label={dict.nav.backLabel} className="mb-3" />

        {/* Editorial Title Bar */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b-2 border-brand pb-3">
          <h1
            id="contact-heading"
            className="text-4xl uppercase type-wide-bold leading-none text-brand sm:text-[48px]"
          >
            {dict.contact.heading}
          </h1>
          <span className="type-writer text-xs lowercase text-ink-subtle sm:text-sm">
            {dict.contact.availabilityBadge}
          </span>
        </div>

        <p className="mt-5 max-w-[620px] text-sm leading-relaxed type-body text-ink-subtle sm:text-base">
          {dict.contact.leadCopy}
        </p>

        {/* Primary Direct Email Focal Row */}
        <div className="mt-9 border-t-[1.5px] border-line pt-7 pb-8">
          <p className="type-writer text-xs uppercase text-ink-subtle">
            {dict.contact.mailHeading}
          </p>

          <div className="mt-3 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <a
              href={`mailto:${PROFILE.email}`}
              className="group inline-flex min-h-11 items-baseline gap-2.5 text-2xl lowercase type-wide-bold tracking-tight break-all text-brand transition-opacity hover:opacity-80 sm:text-3xl md:text-[38px]"
            >
              <span>{PROFILE.email.toLowerCase()}</span>
              <span
                aria-hidden="true"
                className="inline-block text-xl text-accent-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:text-2xl"
              >
                &#8599;
              </span>
            </a>

            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`type-wide-medium inline-flex min-h-11 items-center justify-center rounded-full border-[1.5px] px-5 text-sm lowercase transition-colors ${
                  copyState === 'copied'
                    ? 'border-[#0B4F3A] bg-[#0B4F3A] text-[#F8F6F0]'
                    : 'border-brand text-brand hover:bg-[#0B4F3A] hover:text-[#F8F6F0]'
                }`}
              >
                {copyState === 'copied'
                  ? dict.contact.copiedFeedback
                  : dict.contact.copyEmailCta}
              </button>
              <span
                role="status"
                aria-live="polite"
                className="sr-only"
              >
                {copyState === 'copied'
                  ? dict.contact.copiedFeedback
                  : copyState === 'failed'
                    ? dict.contact.copyFailedFeedback
                    : ''}
              </span>
            </div>
          </div>

          {copyState === 'failed' && (
            <p className="mt-2 text-xs type-body text-ink-subtle">
              {dict.contact.copyFailedFeedback}
            </p>
          )}
        </div>

        {/* Structured Channels & Location Ledger */}
        <div className="border-t-[1.5px] border-line">
          <ul className="divide-y divide-line border-b border-line">
            {PROFILE.socials.map((social, idx) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-baseline justify-between gap-6 py-5 text-ink transition-opacity hover:opacity-80"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="type-writer text-xs text-ink-subtle">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-lg type-wide-bold sm:text-xl">
                      {social.label}
                    </span>
                  </span>

                  <span className="flex items-baseline gap-3">
                    <span className="type-writer text-xs text-ink-subtle sm:text-sm">
                      {social.handle}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-base transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      &#8599;
                    </span>
                  </span>
                </a>
              </li>
            ))}

            <li className="flex flex-wrap items-baseline justify-between gap-4 py-5 text-ink">
              <span className="flex items-baseline gap-4">
                <span className="type-writer text-xs text-ink-subtle">
                  {String(PROFILE.socials.length + 1).padStart(2, '0')}
                </span>
                <span className="text-lg lowercase type-wide-bold sm:text-xl">
                  {dict.contact.locationHeading.toLowerCase()}
                </span>
              </span>

              <span className="flex items-baseline gap-3 text-right">
                <span className="text-sm type-body text-ink sm:text-base">
                  {dict.contact.locationNote}
                </span>
                <span className="type-writer text-xs text-ink-subtle">
                  {dict.contact.timezoneLabel}
                </span>
              </span>
            </li>
          </ul>
        </div>

        {/* Grounded Cross-Navigation */}
        <div className="mt-10 flex flex-wrap items-center gap-8 text-ink">
          <Link
            href="/work"
            className="group type-wide-medium inline-flex min-h-11 items-center gap-2 text-base lowercase sm:text-lg"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >
              &#8594;
            </span>
            <span>{dict.home.ctaWork}</span>
          </Link>

          <Link
            href="/about"
            className="group type-wide-medium inline-flex min-h-11 items-center gap-2 text-base lowercase sm:text-lg"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >
              &#8594;
            </span>
            <span>{dict.home.ctaAbout}</span>
          </Link>
        </div>

        <SiteFooter className="mt-16" />
      </motion.div>
    </section>
  );
}
