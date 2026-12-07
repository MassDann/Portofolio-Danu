'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROFILE } from '@/content/profile';
import { usePortfolio } from '@/context/portfolio-context';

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
      className="mx-auto min-h-dvh w-full max-w-[960px] px-6 pt-40 pb-24 sm:px-12 lg:px-0 lg:pt-56"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1
          id="contact-heading"
          className="border-b-2 border-ink pb-3 text-4xl uppercase type-wide-bold leading-none text-ink sm:text-[48px]"
        >
          {dict.contact.heading}
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2">
          {/* Left MAIL column */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-8">
            <h2 className="shrink-0 text-lg uppercase type-wide-bold text-ink sm:text-[20px]">
              {dict.contact.mailHeading}
            </h2>
            <div className="space-y-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="type-wide-medium inline-flex min-h-11 items-center gap-2 text-lg break-all text-ink sm:text-[20px]"
              >
                <span aria-hidden="true">&#8599;</span>
                <span>{PROFILE.email.toLowerCase()}</span>
              </a>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="type-body inline-flex min-h-9 items-center border-b border-ink/60 text-sm lowercase text-ink-subtle transition-colors hover:border-ink hover:text-ink"
                >
                  {dict.contact.copyEmailCta}
                </button>
                <span
                  role="status"
                  aria-live="polite"
                  className="text-xs type-body text-ink"
                >
                  {copyState === 'copied'
                    ? dict.contact.copiedFeedback
                    : copyState === 'failed'
                      ? dict.contact.copyFailedFeedback
                      : ''}
                </span>
              </div>
            </div>
          </div>

          {/* Right SOCIAL MEDIAS column */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-8">
            <h2 className="shrink-0 text-lg uppercase type-wide-bold text-ink sm:text-[20px]">
              {dict.contact.socialHeading}
            </h2>
            <ul className="space-y-1">
              {PROFILE.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      social.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="type-wide-medium inline-flex min-h-11 items-center gap-2 text-lg lowercase text-ink sm:text-[20px]"
                  >
                    <span aria-hidden="true">&#8599;</span>
                    <span>{social.label.toLowerCase()}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-14 text-sm type-body text-ink-subtle">
          {dict.contact.locationNote}
        </p>
      </motion.div>
    </section>
  );
}
