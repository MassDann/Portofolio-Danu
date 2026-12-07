# Architecture Decision Record: Next.js 16 Persistent WebGL Portfolio

- **Status**: Approved
- **Date**: 2026-12-07
- **Deciders**: Project Owner (Mochamad Danu Rizkyarto) and Principal Engineering Agent

## 1. Context

The portfolio requires a complete ground-up rebuild modeled after the interaction architecture of `itssharl.ee`:
- Multi-route editorial structure (`/`, `/work`, `/work/[slug]`, `/about`, `/contact`) with clean URLs and per-page metadata.
- A persistent Three.js WebGL stage where floating 3D geometric shapes never reload during route transitions, instead interpolating smoothly between route-specific formations and project hover states.
- Bilingual (`ID` / `EN`) UI switching, non-blocking `"Materializing shapes..."` preloader, WCAG 2.2 AA accessibility, and `prefers-reduced-motion` fallbacks.

## 2. Options Considered

| Criterion | Option A: Next.js 16 (App Router) + React 19 + R3F v9 (Selected) | Option B: Vite 8 SPA + React 19 + R3F v9 | Option C: Astro 7 + React 19 Islands + R3F v9 |
| :--- | :--- | :--- | :--- |
| **User Constraint Alignment** | Directly satisfies explicit owner selection of Next.js + React | Uses React without Next.js routing/SSG | Wraps React inside Astro islands |
| **Persistent 3D Stage** | Mounted once in `src/app/layout.tsx`; persists across `<Link>` navigations | Mounted at SPA root; persists across client routes | Requires `ClientRouter` + `transition:persist` bridge |
| **SEO & Per-Route Metadata** | Native static generation and `Metadata` API per route and project slug | Single `index.html` shell unless custom prerender added | Strong static HTML generation |
| **DOM + 3D State Coordination** | Shared React context (`SceneProvider`) directly links hovered project and pathname to R3F | Shared React context | Requires cross-island custom store or window events |

## 3. Decision

Adopt **Option A**:
- **Runtime & Framework**: Next.js 16 (App Router) with React 19 and TypeScript 5 (`strict: true`).
- **3D Engine**: `three`, `@react-three/fiber` v9 (React 19 compatible renderer), and `@react-three/drei` v10, dynamically loaded on the client inside a persistent root stage component with graceful non-WebGL fallback.
- **UI Motion**: `motion` (`motion/react`) for editorial text reveals, preloader curtain, and menu drawer transitions.
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`) + self-hosted `@fontsource-variable` variable fonts (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`) for offline-resilient builds and zero external font latency.
- **State Boundary**: Lightweight React Context (`PortfolioProvider`) holding `locale` (`id` | `en`), `hoveredProjectIndex`, `isMenuOpen`, and `isSceneReady`. No external state library (Zustand/Redux) is needed.
- **Testing**: Node.js built-in test runner (`node --test` with `--experimental-strip-types` / `.mjs` harness) validating content integrity, bilingual parity, slug uniqueness, and route-to-3D preset resolution.

## 4. Component Topology

```mermaid
flowchart TD
    RootLayout["src/app/layout.tsx (Server Root + Fonts + Metadata)"] --> ClientShell["PortfolioShell (Client Boundary)"]
    ClientShell --> StateCtx["PortfolioProvider (Locale, Hover Index, Scene Ready, Menu State)"]
    StateCtx --> Preloader["PreloaderCurtain ('Materializing shapes...')"]
    StateCtx --> Stage["PersistentShapeStage (R3F Canvas + WebGL Fallback)"]
    StateCtx --> Frame["EditorialFrame (Top Brand, ID/EN Toggle, Menu Overlay, Footer)"]
    StateCtx --> RouteSlot["Next.js Route Children"]
    RouteSlot --> HomePage["/ (Home Hero)"]
    RouteSlot --> WorkPage["/work (Interactive Project List)"]
    RouteSlot --> WorkDetail["/work/[slug] (Static Case Study)"]
    RouteSlot --> AboutPage["/about (Biography & Education)"]
    RouteSlot --> ContactPage["/contact (Direct Channels)"]
```

## 5. Consequences

- **Positive**: Clean separation between server-rendered route metadata/HTML semantics and the persistent client-side WebGL stage; zero WebGL context re-initialization across page transitions; minimal dependency footprint.
- **Tradeoffs & Safeguards**: Because Three.js accesses browser WebGL APIs, all R3F components are isolated behind `"use client"` inside `src/components/canvas/` and wrapped in an error/capability check so headless browsers, low-GPU devices, and `prefers-reduced-motion` users always receive a legible, functional experience.
