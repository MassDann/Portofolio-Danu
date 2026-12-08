'use client';

import React from 'react';
import Link from 'next/link';
import { PROFILE } from '@/content/profile';
import { usePortfolio } from '@/context/portfolio-context';

export function SiteFooter({ className = '' }: { className?: string }) {
  const { locale, dict } = usePortfolio();

  return (
    <footer
      className={`no-print w-full border-t border-ink/25 pt-8 pb-10 text-ink ${className}`}
    >
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="type-wide-bold text-sm uppercase tracking-tight text-ink">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs type-body text-ink-subtle">
            {PROFILE.location[locale]} · &copy; 2026
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm lowercase"
        >
          <Link
            href="/"
            className="type-wide-medium text-ink-subtle transition-colors hover:text-ink"
          >
            {dict.nav.home}
          </Link>
          <Link
            href="/work"
            className="type-wide-medium text-ink-subtle transition-colors hover:text-ink"
          >
            {dict.nav.work}
          </Link>
          <Link
            href="/about"
            className="type-wide-medium text-ink-subtle transition-colors hover:text-ink"
          >
            {dict.nav.about}
          </Link>
          <Link
            href="/contact"
            className="type-wide-medium text-ink-subtle transition-colors hover:text-ink"
          >
            {dict.nav.contact}
          </Link>

          <span aria-hidden="true" className="hidden text-ink/30 sm:inline">
            |
          </span>

          <a
            href={`mailto:${PROFILE.email}`}
            className="type-body text-ink-subtle transition-colors hover:text-ink"
          >
            email &#8599;
          </a>
          {PROFILE.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="type-body text-ink-subtle transition-colors hover:text-ink"
            >
              {social.label.toLowerCase()} &#8599;
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
