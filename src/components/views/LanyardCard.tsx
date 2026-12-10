'use client';

import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { PROFILE } from '@/content/profile';
import { usePortfolio } from '@/context/portfolio-context';

const STRAP_REST_LENGTH = 104;
const MAX_PULL_X = 88;
const MAX_PULL_DOWN = 64;
const MAX_PULL_UP = 22;

function rubberBand(value: number, limit: number): number {
  const abs = Math.abs(value);
  const damped = (abs * limit) / (abs + limit * 0.65);
  return Math.sign(value) * damped;
}

function PixelHeart({ filled = true }: { filled?: boolean }) {
  return (
    <svg
      width="16"
      height="14"
      viewBox="0 0 9 8"
      fill="none"
      aria-hidden="true"
      style={{ shapeRendering: 'crispEdges' }}
    >
      <path
        d="M1 0H3V1H4V2H5V1H6V0H8V1H9V4H8V5H7V6H6V7H5V8H4V7H3V6H2V5H1V4H0V1H1V0Z"
        fill={filled ? '#E8A33D' : '#283830'}
      />
      {filled && <rect x="1" y="1" width="1" height="1" fill="#F7D59C" />}
    </svg>
  );
}

function PixelSparkle({ size = 12, color = '#E8A33D' }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 7 7"
      fill="none"
      aria-hidden="true"
      style={{ shapeRendering: 'crispEdges' }}
    >
      <path d="M3 0H4V3H7V4H4V7H3V4H0V3H3V0Z" fill={color} />
    </svg>
  );
}

function PixelCursorGlyph() {
  return (
    <svg
      width="20"
      height="24"
      viewBox="0 0 11 14"
      fill="none"
      aria-hidden="true"
      style={{ shapeRendering: 'crispEdges' }}
    >
      <path
        d="M0 0H1V1H2V2H3V3H4V4H5V5H6V6H7V7H8V8H9V9H5V11H6V13H4V11H3V9H2V10H1V11H0V0Z"
        fill="#f0f2ec"
      />
      <path
        d="M1 2H2V3H3V4H4V5H5V6H6V7H7V8H4V10H5V12H4V10H3V8H2V9H1V2Z"
        fill="#111613"
      />
    </svg>
  );
}

function PixelLevelBar() {
  const segments = [true, true, true, true, true, true, false];
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      <span className="type-writer text-[8px] tracking-wider text-[#E8A33D]">XP</span>
      <div className="flex items-center gap-[2px] rounded-[3px] border border-[#DCE8DD]/35 bg-[#121C17] p-[2px]">
        {segments.map((filled, index) => (
          <span
            key={index}
            className="block h-[5px] w-[5px]"
            style={{
              backgroundColor: filled
                ? index >= 4
                  ? '#E8A33D'
                  : '#3C8A6D'
                : 'rgba(220, 232, 221, 0.16)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

function PixelTerminalIcon() {
  return (
    <svg
      width="20"
      height="15"
      viewBox="0 0 12 9"
      fill="none"
      aria-hidden="true"
      style={{ shapeRendering: 'crispEdges' }}
    >
      <rect x="0" y="0" width="12" height="9" fill="#17201b" />
      <path
        d="M0 0H12V1H0V0ZM0 8H12V9H0V8ZM0 1H1V8H0V1ZM11 1H12V8H11V1Z"
        fill="#86be9e"
      />
      {/* >_ prompt inside pixel screen */}
      <path d="M2 3H3V4H4V5H3V6H2V5H3V4H2V3Z" fill="#E8A33D" />
      <rect x="5" y="5" width="3" height="1" fill="#DCE8DD" />
    </svg>
  );
}

function LanyardClaspSvg() {
  return (
    <svg
      width="36"
      height="34"
      viewBox="0 0 36 34"
      fill="none"
      aria-hidden="true"
      className="block drop-shadow-sm"
    >
      <rect x="7" y="0" width="22" height="8" rx="2" fill="#2c3831" />
      <rect x="9" y="1.5" width="18" height="2" rx="1" fill="#86be9e" opacity="0.55" />
      <rect
        x="13"
        y="7"
        width="10"
        height="11"
        rx="5"
        stroke="#62756a"
        strokeWidth="2.4"
        fill="none"
      />
      <rect x="11" y="16" width="14" height="14" rx="3.5" fill="#222c26" />
      <rect x="14.5" y="19" width="7" height="8" rx="2.5" fill="#a8bfb0" opacity="0.4" />
    </svg>
  );
}

function RetroBadgeFace({
  photoUrl,
  isDragging,
  statusIndex,
  onCycleStatus,
}: {
  photoUrl: string;
  isDragging: boolean;
  statusIndex: number;
  onCycleStatus: () => void;
}) {
  const { locale } = usePortfolio();

  const statusLabels =
    locale === 'id'
      ? ['LVL 07 · IPK 3.91', 'WEB & IT INFRA', 'SIAP BERKOLABORASI']
      : ['LVL 07 · GPA 3.91', 'WEB & IT INFRA', 'READY TO BUILD'];

  const activeStatus = statusLabels[statusIndex % statusLabels.length];

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[20px] border-2 border-[#c8d8cc]/80 bg-[#0e1310] p-[5px] text-[#f0f2ec] shadow-[0_24px_54px_-16px_rgba(15,20,17,0.68)] transition-shadow duration-300 select-none ${
        isDragging ? 'shadow-[0_30px_64px_-12px_rgba(15,20,17,0.82)]' : ''
      }`}
    >
      {/* Inner cartridge frame */}
      <div
        className="relative overflow-hidden rounded-[14px] border border-[#86be9e]/35 bg-[#0a0e0c] px-3.5 pt-2.5 pb-3.5"
        style={{
          backgroundImage:
            'radial-gradient(rgba(134, 190, 158, 0.14) 1px, transparent 1px)',
          backgroundSize: '8px 8px',
        }}
      >
        {/* Subtle retro CRT scanlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 3px)',
          }}
        />

        {/* Punched lanyard slot */}
        <div className="relative z-10 mb-2.5 flex justify-center">
          <div
            aria-hidden="true"
            className="h-3 w-14 rounded-full border-[1.5px] border-[#c8d8cc]/75 bg-[#1b231e] shadow-inner"
          />
        </div>

        {/* Header row: DANU + role + 3 pixel hearts & checker accent */}
        <div className="relative z-10 flex items-start justify-between gap-2">
          <div className="border-l-2 border-[#86be9e] pl-2">
            <div className="flex items-center gap-1.5">
              <span className="type-wide-bold text-xl leading-none tracking-wider text-[#f0f2ec]">
                DANU
              </span>
              <span aria-hidden="true" className="text-[11px] text-[#e3e87d]">
                &#9654;
              </span>
            </div>
            <p className="type-writer mt-1 text-[10px] tracking-wider text-[#a8bfb0]">
              WEB &amp; IT INFRA
            </p>
          </div>

          <div className="flex flex-col items-end gap-1.5 pt-0.5">
            <div className="flex items-center gap-1">
              <PixelHeart />
              <PixelHeart />
              <PixelHeart />
            </div>
            <PixelLevelBar />
            <div className="flex items-center gap-1.5">
              <PixelTerminalIcon />
              <span className="type-writer text-[8px] tracking-wider text-[#86be9e]">
                ONLINE
              </span>
            </div>
          </div>
        </div>

        {/* Pixel Portrait Stage (true-to-original colors, zero muddy blend/tint) */}
        <div className="relative z-10 mt-2.5">
          {/* Decorative pixel accents framing portrait */}
          <div aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 z-20">
            <PixelSparkle size={11} color="#e3e87d" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute top-7 right-2.5 z-20">
            <PixelSparkle size={10} color="#86be9e" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute right-2 bottom-4 z-20">
            <PixelCursorGlyph />
          </div>

          {/* Crisp pure-black pixel portrait window matching original photo background */}
          <div className="relative mx-auto aspect-[4/4.35] w-full overflow-hidden rounded-[10px] border border-[#86be9e]/35 bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoUrl}
              alt={PROFILE.fullName}
              draggable={false}
              style={{ imageRendering: 'pixelated' }}
              className="pointer-events-none h-full w-full object-cover object-top select-none"
            />
          </div>
        </div>

        {/* Interactive Retro Status Pill */}
        <div className="relative z-20 mt-2.5 flex items-center justify-between gap-2">
          <PixelSparkle size={11} color="#e3e87d" />

          <button
            type="button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={onCycleStatus}
            className="type-writer flex-1 cursor-pointer rounded-md border-[1.5px] border-[#86be9e]/80 bg-[#121915]/95 px-2.5 py-1.5 text-center text-[10px] font-semibold tracking-wider text-[#f0f2ec] transition-colors hover:border-[#e3e87d] hover:text-[#e3e87d]"
          >
            <span aria-hidden="true" className="mr-1 text-[#e3e87d]">
              &#9654;
            </span>
            {activeStatus}
          </button>

          <PixelSparkle size={11} color="#86be9e" />
        </div>

        {/* Micro studio pass footer */}
        <div className="relative z-10 mt-2.5 flex items-center justify-between border-t border-[#86be9e]/25 pt-2 text-[9px] type-writer text-[#a8bfb0]/85">
          <span>UBSI · TI 07</span>
          <span>DEPOK, ID</span>
        </div>
      </div>
    </div>
  );
}

export function LanyardCard({ variant = 'desktop' }: { variant?: 'desktop' | 'mobile' }) {
  const { prefersReducedMotion } = usePortfolio();
  const [isDragging, setIsDragging] = useState(false);
  const [statusIndex, setStatusIndex] = useState(0);
  const dragOriginRef = useRef<{ x: number; y: number } | null>(null);
  const cardBoundsRef = useRef<HTMLDivElement | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 165, damping: 12, mass: 1.05 });
  const springY = useSpring(rawY, { stiffness: 185, damping: 14, mass: 1.0 });

  const hoverRotateX = useMotionValue(0);
  const hoverRotateY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(25);
  const sheenOpacity = useMotionValue(0);

  const smoothTiltX = useSpring(hoverRotateX, { stiffness: 220, damping: 22 });
  const smoothTiltY = useSpring(hoverRotateY, { stiffness: 220, damping: 22 });

  const strapRotate = useTransform([springX, springY], (values: number[]) => {
    const x = values[0] ?? 0;
    const y = values[1] ?? 0;
    return (-Math.atan2(x, STRAP_REST_LENGTH + y) * 180) / Math.PI;
  });

  const strapScaleY = useTransform([springX, springY], (values: number[]) => {
    const x = values[0] ?? 0;
    const y = values[1] ?? 0;
    return Math.hypot(x, STRAP_REST_LENGTH + y) / STRAP_REST_LENGTH;
  });

  const cardSwingZ = useTransform(springX, [-MAX_PULL_X, MAX_PULL_X], [15, -15]);
  const sheenBackground = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(227, 232, 125, 0.16) 0%, rgba(134, 190, 158, 0.08) 32%, rgba(255, 255, 255, 0) 64%)`;

  const cycleStatus = () => {
    setStatusIndex((prev) => prev + 1);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragOriginRef.current = { x: event.clientX, y: event.clientY };
    setIsDragging(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;

    if (dragOriginRef.current) {
      const dx = event.clientX - dragOriginRef.current.x;
      const dy = event.clientY - dragOriginRef.current.y;
      rawX.set(rubberBand(dx, MAX_PULL_X));
      rawY.set(dy >= 0 ? rubberBand(dy, MAX_PULL_DOWN) : rubberBand(dy, MAX_PULL_UP));
      return;
    }

    const rect = cardBoundsRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;
    hoverRotateY.set((relX - 0.5) * 13);
    hoverRotateX.set((0.5 - relY) * 10);
    sheenX.set(relX * 100);
    sheenY.set(relY * 100);
    sheenOpacity.set(1);
  };

  const handlePointerEnd = () => {
    if (dragOriginRef.current) {
      dragOriginRef.current = null;
      setIsDragging(false);
      rawX.set(0);
      rawY.set(0);
    }
  };

  const handlePointerLeave = () => {
    hoverRotateX.set(0);
    hoverRotateY.set(0);
    sheenOpacity.set(0);
  };

  if (variant === 'mobile') {
    return (
      <div className="no-print mx-auto mb-9 max-w-[272px] lg:hidden">
        <div className="flex flex-col items-center">
          <div className="relative z-10 -mb-4">
            <LanyardClaspSvg />
          </div>
          <RetroBadgeFace
            photoUrl={PROFILE.photoUrl}
            isDragging={false}
            statusIndex={statusIndex}
            onCycleStatus={cycleStatus}
          />
        </div>
      </div>
    );
  }

  return (
    <aside
      aria-label={PROFILE.fullName}
      className="no-print pointer-events-none fixed top-0 right-10 z-20 hidden w-[264px] flex-col items-center lg:flex xl:right-14 xl:w-[278px]"
    >
      <div
        className="relative flex w-full flex-col items-center"
        style={{ perspective: '1000px' }}
      >
        {/* Dark olive woven lanyard strap with Matcha stitch accents */}
        <motion.div
          aria-hidden="true"
          style={{
            height: `${STRAP_REST_LENGTH}px`,
            transformOrigin: '50% 0%',
            rotate: prefersReducedMotion ? 0 : strapRotate,
            scaleY: prefersReducedMotion ? 1 : strapScaleY,
          }}
          className="relative w-8 overflow-hidden bg-[#171f1b] shadow-md"
        >
          <div className="absolute inset-y-0 left-1 w-px bg-[#86be9e]/45" />
          <div className="absolute inset-y-0 right-1 w-px bg-[#86be9e]/45" />
          <span
            className="type-writer absolute inset-0 flex items-center justify-center text-[8px] tracking-[0.24em] whitespace-nowrap text-[#d7e6da]/65 uppercase"
            style={{ writingMode: 'vertical-rl' }}
          >
            DANU RIZKYARTO
          </span>
        </motion.div>

        {/* Hanging clasp + draggable/swinging retro cartridge badge */}
        <motion.div
          ref={cardBoundsRef}
          data-cursor="interactive"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onPointerLeave={handlePointerLeave}
          style={{
            x: prefersReducedMotion ? 0 : springX,
            y: prefersReducedMotion ? 0 : springY,
            rotateZ: prefersReducedMotion ? 0 : cardSwingZ,
            rotateX: prefersReducedMotion ? 0 : smoothTiltX,
            rotateY: prefersReducedMotion ? 0 : smoothTiltY,
            transformOrigin: '50% 0%',
            transformStyle: 'preserve-3d',
            touchAction: 'none',
          }}
          className={`pointer-events-auto relative -mt-3 flex w-full flex-col items-center ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <div className="relative z-20 -mb-4">
            <LanyardClaspSvg />
          </div>

          <div className="relative w-full">
            <RetroBadgeFace
              photoUrl={PROFILE.photoUrl}
              isDragging={isDragging}
              statusIndex={statusIndex}
              onCycleStatus={cycleStatus}
            />
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                style={{
                  background: sheenBackground,
                  opacity: sheenOpacity,
                }}
                className="pointer-events-none absolute inset-0 rounded-[20px] transition-opacity duration-300"
              />
            )}
          </div>
        </motion.div>
      </div>
    </aside>
  );
}
