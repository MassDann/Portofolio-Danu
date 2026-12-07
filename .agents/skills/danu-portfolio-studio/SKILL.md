---
name: danu-portfolio-studio
description: >-
  Use this skill whenever building, redesigning, adding projects, tuning 3D
  WebGL scenes, editing UI animations, updating bilingual ID/EN copy, or
  validating Mochamad Danu Rizkyarto's portfolio (portofolio-danu) built with
  Next.js App Router, React 19, TypeScript, React Three Fiber v9, Tailwind CSS
  v4, and Motion.
---

# Danu Portfolio Studio

Authoritative runbook for maintaining and extending `portofolio-danu`, an interactive creative developer and designer portfolio inspired by the persistent-canvas editorial mechanics of `itssharl.ee` and tailored to **Mochamad Danu Rizkyarto**.

## 1. Core Architectural Invariants

1. **Persistent Single WebGL Canvas (`src/components/canvas/PersistentShapeStage.tsx`)**
   - Mount ONE `<Canvas>` inside the root layout (`src/app/layout.tsx`) behind the DOM shell.
   - Never unmount or recreate `<Canvas>` across route transitions (`/`, `/work`, `/work/[slug]`, `/about`, `/contact`).
   - Drive 3D shape formations, material accents, and camera offsets declaratively from the active pathname and hovered project index using frame-rate-independent damping (`THREE.MathUtils.damp`).
   - Respect `prefers-reduced-motion` and WebGL context failures: freeze continuous rotation/float when reduced motion is active, and render a clean CSS studio backdrop if WebGL is unavailable.

2. **Fixed Editorial Frame Shell (`src/components/shell/EditorialFrame.tsx`)**
   - Keep the outer viewport chrome minimal and persistent:
     - Top-left: brand mark (`danu / mochamad danu rizkyarto`) linking to `/`.
     - Top-right: bilingual toggle (`ID` / `EN`) and accessible `Menu` drawer trigger (`aria-expanded`, `Escape` close, focus return).
     - Bottom bar: concise authorship credit and active route indicator.
   - Primary pages fit cleanly within a deliberate editorial composition (`min-h-dvh`) without generic SaaS card grids, neon glow clichés, or decorative grid wallpaper (`FE-013`).

3. **Single-Source Typed Content (`src/content/`)**
   - Store profile metadata, education, and social channels in `src/content/profile.ts`.
   - Store all portfolio case studies in `src/content/projects.ts` with bilingual fields (`id` and `en`), category tags, year, stack list, 3D accent palette/formation key, and verified links.
   - Never hardcode project copy inside page components or leave placeholder text (`TODO`, `Lorem ipsum`, `Sample`) in UI (`FE-014`).

4. **Accessibility and Styling Discipline (`FE-009`..`FE-019`)**
   - Maintain WCAG 2.2 AA contrast (`>= 4.5:1` for body copy, `>= 3:1` for large display type and interactive borders) across all surfaces.
   - Use CSS logical properties where directional spacing applies, visible `:focus-visible` outlines, and `>= 44x44px` interactive hit areas on touch viewports.
   - Define all color, surface, and typography tokens in `src/app/globals.css` via Tailwind CSS v4 `@theme`.

## 2. Standard Workflows

### A. Adding or Updating a Project
1. Follow [content-and-i18n-playbook.md](./references/content-and-i18n-playbook.md).
2. Add or edit the typed entry in `src/content/projects.ts` with complete `id` and `en` translations and a unique kebab-case `slug`.
3. Assign a shape formation preset (or add a new preset following [r3f-scene-recipes.md](./references/r3f-scene-recipes.md)) so hovering and opening `/work/[slug]` shifts the 3D composition smoothly.
4. Run `npm test` to verify slug uniqueness, bilingual completeness, and preset integrity.

### B. Tuning 3D Shapes, Materials, or Preloader
1. Read [r3f-scene-recipes.md](./references/r3f-scene-recipes.md) before modifying Three.js geometries, lighting, or shaders.
2. Reuse shared geometry instances (`useMemo` or module-level primitives) rather than allocating new geometries per frame.
3. Keep the `"Materializing shapes..."` preloader non-blocking: transition out immediately once the first WebGL frame renders or after a strict fallback timeout (`<= 1200ms`) so content is never trapped behind a stuck loader.

### C. Changing Routes, Layout, or Design Direction
1. Update `docs/DESIGN.md`, `docs/flow-overview.md`, and `docs/api-contract.md` in the same change whenever routes, interaction states, or visual tokens change.
2. Refresh `.agent-context/state/active-memory.json` at task completion when material architectural or feature changes land.

## 3. Mandatory Verification Gate

Before declaring any change complete, run:

```powershell
npm run validate
```

`npm run validate` must execute and pass all four checks with zero errors:
1. `npm run lint` (ESLint)
2. `npm run typecheck` (`tsc --noEmit`)
3. `npm test` (Node built-in contract tests for content, i18n parity, and 3D route presets)
4. `npm run build` (Next.js production build and static route verification)
