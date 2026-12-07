# Mochamad Danu Rizkyarto - Interactive 3D Portfolio

Personal portfolio website for **Mochamad Danu Rizkyarto (Danu)**, a multidisciplinary UI/UX designer and frontend web developer based in Depok, West Java, Indonesia.

The site combines a single-screen editorial frame with a persistent WebGL 3D geometric stage built on **Next.js 16**, **React 19**, **TypeScript**, **React Three Fiber v9**, **Tailwind CSS v4**, and **Motion**.

## Key Capabilities

- **Persistent 3D Geometric Stage**: A single `<Canvas>` mounted at the root layout renders floating studio-lit 3D primitives that respond to pointer parallax and smoothly morph formations across routes without reloading the WebGL context.
- **Non-Blocking Preloader**: Opens with a crisp `"Materializing shapes..."` handshake that dismisses automatically when the first 3D frame renders (with a deterministic timeout fallback).
- **Fixed Editorial Frame**: Minimal edge navigation with brand identity, instant `ID / EN` language toggle, accessible fullscreen `Menu` overlay, and keyboard navigation.
- **Focused Route Architecture**:
  - `/` - Hero introduction and direct entry links.
  - `/work` - Numbered interactive project index that shifts 3D object formations and accents on hover.
  - `/work/[slug]` - Project case study view covering challenge, role, stack, and outcome.
  - `/about` - Biography, education history, core disciplines, and printable/downloadable resume summary.
  - `/contact` - Direct email and social channels.
- **Accessibility Floor**: WCAG 2.2 AA contrast compliance, full keyboard operability, semantic landmarks, and `prefers-reduced-motion` + non-WebGL fallbacks.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19
- **Language**: TypeScript 5 (`strict: true`)
- **3D / WebGL**: Three.js, `@react-three/fiber` v9, `@react-three/drei` v10
- **Animation**: `motion` (`motion/react`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`) + self-hosted `@fontsource-variable` fonts
- **Testing & Quality**: ESLint 9, TypeScript compiler check, Node.js native test runner (`node --test`)

## Getting Started

### Prerequisites

- Node.js 20.9+ and npm 10+

### Installation

```bash
npm install
```

### Local Development

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Validation & Production Build

Run the full quality gate (lint, typecheck, contract tests, and production build):

```bash
npm run validate
```

Individual commands:

```bash
npm run lint       # Run ESLint
npm run typecheck  # Run tsc --noEmit
npm test           # Run Node.js content, i18n, and 3D preset contract tests
npm run build      # Build production Next.js bundle
npm run start      # Start production server
```

## Updating Portfolio Content

- **Profile, education, and social links**: Edit `src/content/profile.ts`
- **Projects and bilingual case studies**: Edit `src/content/projects.ts`
- **UI copy (`ID` / `EN`)**: Edit `src/content/dictionary.ts`
- **3D route formations**: Edit `src/lib/scene-presets.ts`

## Project Documentation

See [docs/doc-index.md](./docs/doc-index.md) for the complete documentation routing map, architecture decisions, interaction flows, route contracts, and design system specification.
