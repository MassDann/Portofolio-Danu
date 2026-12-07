'use client';

import React from 'react';
import Link from 'next/link';
import { usePortfolio } from '@/context/portfolio-context';

export default function NotFound() {
  const { dict } = usePortfolio();

  return (
    <section className="mx-auto flex min-h-dvh w-full max-w-[960px] flex-col justify-center px-6 sm:px-12 lg:px-0">
      <p className="type-writer text-2xl text-ink">404</p>
      <h1 className="mt-2 border-b-2 border-ink pb-3 text-3xl uppercase type-wide-bold text-ink sm:text-[48px]">
        {dict.notFound.heading}
      </h1>
      <p className="mt-6 text-base type-body text-ink sm:text-lg">
        {dict.notFound.description}
      </p>
      <Link
        href="/"
        className="type-wide-medium mt-6 inline-flex min-h-11 items-center gap-2 text-lg lowercase text-ink"
      >
        <span aria-hidden="true">&#8594;</span>
        <span>{dict.notFound.backHome}</span>
      </Link>
    </section>
  );
}
