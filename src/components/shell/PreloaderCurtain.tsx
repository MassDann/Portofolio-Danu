'use client';

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { usePortfolio } from '@/context/portfolio-context';

export function PreloaderCurtain() {
  const { isSceneReady, dict, prefersReducedMotion } = usePortfolio();

  return (
    <AnimatePresence>
      {!isSceneReady && (
        <motion.div
          key="preloader-curtain"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: prefersReducedMotion ? 0.1 : 0.5,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          aria-live="polite"
          className="preloader-curtain fixed inset-0 z-[80] flex flex-col items-center justify-between bg-page py-12 text-ink pointer-events-none no-print"
        >
          <span aria-hidden="true" />
          <div className="flex flex-col items-center gap-4">
            <span className="h-3 w-3 animate-pulse rounded-full bg-ink" />
            <p className="type-wide-medium text-sm tracking-tight text-ink">
              {dict.preloader.status}
            </p>
          </div>
          <p className="type-body text-sm text-ink-subtle">
            {dict.nav.footerCredit} &copy; 2026
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
