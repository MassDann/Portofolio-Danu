'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  getCertificationById,
  PROFILE,
  type CertificationItem,
} from '@/content/profile';
import { usePortfolio } from '@/context/portfolio-context';

function drawWatermark(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate((-24 * Math.PI) / 180);

  const fontSize = Math.max(18, Math.round(width * 0.022));
  ctx.font = `700 ${fontSize}px sans-serif`;
  ctx.fillStyle = 'rgba(51, 65, 57, 0.08)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const label = `PREVIEW ONLY | ${PROFILE.fullName.toUpperCase()}`;
  const stepX = Math.max(420, Math.round(width * 0.56));
  const stepY = Math.max(160, Math.round(height * 0.22));

  for (let y = -height; y <= height; y += stepY) {
    for (let x = -width; x <= width; x += stepX) {
      ctx.fillText(label, x, y);
    }
  }
  ctx.restore();
}

function ProtectedCertificateCanvas({
  src,
  alt,
  zoomed,
  loadingText,
  errorText,
}: {
  src: string;
  alt: string;
  zoomed: boolean;
  loadingText: string;
  errorText: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let active = true;
    const img = new window.Image();
    img.decoding = 'async';

    img.onload = () => {
      if (!active) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setStatus('error');
        return;
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      drawWatermark(ctx, canvas.width, canvas.height);
      setStatus('ready');
    };

    img.onerror = () => {
      if (!active) return;
      setStatus('error');
    };

    img.src = src;

    return () => {
      active = false;
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);

  return (
    <div
      className="relative flex min-h-[260px] w-full items-center justify-center select-none"
      onContextMenu={(event) => event.preventDefault()}
      onDragStart={(event) => event.preventDefault()}
    >
      {status === 'loading' && (
        <p className="type-writer text-xs text-ink-subtle sm:text-sm">{loadingText}</p>
      )}
      {status === 'error' && (
        <p className="type-body text-sm text-ink-subtle">{errorText}</p>
      )}

      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        draggable={false}
        className={`pointer-events-none rounded-[12px] border border-ink/25 bg-white shadow-sm transition-all duration-300 ${
          zoomed ? 'w-[150%] max-w-none' : 'max-h-[75vh] w-auto max-w-full'
        } ${status === 'ready' ? 'opacity-100' : 'opacity-0 absolute'}`}
      />

      {/* Transparent protective shield to block long-press/context-save on touch & desktop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10"
        onContextMenu={(event) => event.preventDefault()}
        onDragStart={(event) => event.preventDefault()}
      />
    </div>
  );
}

function CertificatePreviewDialog({
  certificate,
  onClose,
}: {
  certificate: CertificationItem;
  onClose: () => void;
}) {
  const { locale, dict, prefersReducedMotion } = usePortfolio();
  const [pageIndex, setPageIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const totalPages = certificate.previewPages.length;
  const currentSrc = certificate.previewPages[pageIndex] ?? certificate.previewPages[0];
  const title = certificate.title[locale];

  useEffect(() => {
    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if ((event.ctrlKey || event.metaKey) && ['s', 'p', 'u'].includes(event.key.toLowerCase())) {
        event.preventDefault();
        return;
      }
      if (totalPages > 1 && event.key === 'ArrowRight') {
        event.preventDefault();
        setPageIndex((prev) => Math.min(totalPages - 1, prev + 1));
      } else if (totalPages > 1 && event.key === 'ArrowLeft') {
        event.preventDefault();
        setPageIndex((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, totalPages]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-preview-title"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.24 }}
      className="no-print fixed inset-0 z-80 flex items-center justify-center bg-[#1e2420]/75 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
      onContextMenu={(event) => event.preventDefault()}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={prefersReducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="surface-card relative flex max-h-[94dvh] w-full max-w-[1120px] flex-col overflow-hidden rounded-[24px] border-2 border-line bg-card text-ink"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-start justify-between gap-4 border-b-[1.5px] border-ink px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <h2
              id="certificate-preview-title"
              className="text-base type-wide-bold leading-snug text-ink sm:text-lg"
            >
              {title}
            </h2>
            <p className="mt-0.5 text-xs type-body text-ink-subtle sm:text-sm">
              {certificate.issuer} · {certificate.credentialNote[locale]} ({certificate.date[locale]})
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((prev) => !prev)}
              className="type-wide-medium inline-flex min-h-11 items-center justify-center rounded-full border border-ink/45 px-3.5 text-xs lowercase text-ink transition-colors hover:border-ink sm:text-sm"
            >
              {zoomed ? dict.about.previewZoomOut : dict.about.previewZoomIn}
            </button>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={dict.about.previewCloseLabel}
              className="type-wide-medium inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-ink/45 px-4 text-sm lowercase text-ink transition-colors hover:bg-ink hover:text-page"
            >
              {dict.about.previewCloseLabel} &times;
            </button>
          </div>
        </div>

        {/* Protected preview viewport */}
        <div className="flex-1 overflow-auto px-4 py-5 sm:px-7 sm:py-6">
          {currentSrc && (
            <ProtectedCertificateCanvas
              key={currentSrc}
              src={currentSrc}
              alt={title}
              zoomed={zoomed}
              loadingText={dict.about.previewLoading}
              errorText={dict.about.previewError}
            />
          )}
        </div>

        {/* Footer pagination (for multi-page certificates like HaKI & DTS) */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-ink/35 px-5 py-3 sm:px-7">
            <button
              type="button"
              disabled={pageIndex === 0}
              onClick={() => setPageIndex((prev) => Math.max(0, prev - 1))}
              className="type-wide-medium inline-flex min-h-10 items-center gap-1.5 text-sm lowercase text-ink transition-opacity disabled:opacity-35"
            >
              <span aria-hidden="true">&#8592;</span>
              <span>{dict.about.previewPrevPage}</span>
            </button>

            <span className="type-writer text-xs text-ink-subtle sm:text-sm">
              {String(pageIndex + 1).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
            </span>

            <button
              type="button"
              disabled={pageIndex === totalPages - 1}
              onClick={() => setPageIndex((prev) => Math.min(totalPages - 1, prev + 1))}
              className="type-wide-medium inline-flex min-h-10 items-center gap-1.5 text-sm lowercase text-ink transition-opacity disabled:opacity-35"
            >
              <span>{dict.about.previewNextPage}</span>
              <span aria-hidden="true">&#8594;</span>
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export function CertificatePreviewModal() {
  const { activeCertificateId, closeCertificatePreview } = usePortfolio();
  const certificate = activeCertificateId
    ? getCertificationById(activeCertificateId)
    : undefined;

  return (
    <AnimatePresence>
      {certificate && (
        <CertificatePreviewDialog
          key={certificate.id}
          certificate={certificate}
          onClose={closeCertificatePreview}
        />
      )}
    </AnimatePresence>
  );
}
