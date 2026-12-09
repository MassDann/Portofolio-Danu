'use client';

import React from 'react';
import { PortfolioProvider, usePortfolio } from '@/context/portfolio-context';
import { PersistentShapeStage } from '@/components/canvas/PersistentShapeStage';
import { PreloaderCurtain } from '@/components/shell/PreloaderCurtain';
import { EditorialFrame } from '@/components/shell/EditorialFrame';
import { CustomCursor } from '@/components/shell/CustomCursor';
import { CertificatePreviewModal } from '@/components/shell/CertificatePreviewModal';

function ShellViewport({ children }: { children: React.ReactNode }) {
  const { isMenuOpen } = usePortfolio();

  return (
    <>
      <div aria-hidden="true" className="noise-overlay" />
      <CustomCursor />
      <PreloaderCurtain />
      <PersistentShapeStage />
      <EditorialFrame />
      <CertificatePreviewModal />
      <main
        id="main-content"
        aria-hidden={isMenuOpen || undefined}
        className="relative z-10 min-h-dvh w-full transition-opacity duration-150"
        style={{
          opacity: isMenuOpen ? 0 : 1,
          pointerEvents: isMenuOpen ? 'none' : 'auto',
        }}
      >
        {children}
      </main>
    </>
  );
}

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  return (
    <PortfolioProvider>
      <ShellViewport>{children}</ShellViewport>
    </PortfolioProvider>
  );
}
