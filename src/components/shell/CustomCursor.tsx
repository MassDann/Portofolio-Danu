'use client';

import React, { useEffect, useRef } from 'react';
import { usePortfolio } from '@/context/portfolio-context';

export function CustomCursor() {
  const { prefersReducedMotion } = usePortfolio();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    document.documentElement.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let expanded = false;
    let rafId = 0;

    const isInteractiveTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest('a, button, [role="button"], [data-cursor="interactive"]'),
      );
    };

    const handleMove = (event: PointerEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        visible = true;
      }
      expanded = isInteractiveTarget(event.target);
    };

    const handleLeave = () => {
      visible = false;
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;

      const ring = ringRef.current;
      const dot = dotRef.current;

      if (ring && dot) {
        const size = expanded ? 48 : 24;
        const offset = size / 2;
        ring.style.opacity = visible ? '1' : '0';
        ring.style.width = `${size}px`;
        ring.style.height = `${size}px`;
        ring.style.transform = `translate3d(${ringX - offset}px, ${ringY - offset}px, 0)`;
        ring.style.backgroundColor = expanded ? 'var(--ink-page)' : 'transparent';
        ring.style.borderWidth = expanded ? '0px' : '1.5px';
        ring.style.opacity = visible ? (expanded ? '0.68' : '1') : '0';

        dot.style.opacity = visible && !expanded ? '1' : '0';
        dot.style.transform = `translate3d(${mouseX - 2}px, ${mouseY - 2}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[95] rounded-full border-ink no-print"
        style={{
          width: 24,
          height: 24,
          opacity: 0,
          borderColor: 'var(--ink-page)',
          borderStyle: 'solid',
          borderWidth: '1.5px',
          mixBlendMode: 'var(--cursor-blend)' as React.CSSProperties['mixBlendMode'],
          transition: 'width 200ms ease, height 200ms ease, background-color 200ms ease, opacity 180ms ease',
        }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[95] h-1 w-1 rounded-full no-print"
        style={{
          opacity: 0,
          backgroundColor: 'var(--ink-page)',
          mixBlendMode: 'var(--cursor-blend)' as React.CSSProperties['mixBlendMode'],
        }}
      />
    </>
  );
}
