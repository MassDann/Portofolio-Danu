# Web Application & Content Contracts

`portofolio-danu` is a static/client-interactive Next.js 16 web application with no external HTTP backend mutations. Its public contracts consist of **URL route contracts**, **client storage keys**, and **typed content schemas**.

## 1. Public Route Contracts

| Path | Rendering Mode | Purpose | Required Interactive Elements | Error / Empty Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `/` | Static (`SSG`) | Primary introduction, core disciplines, and direct entry CTAs | Links to `/work` and `/about` | Always populated from `PROFILE` and `DICTIONARY` |
| `/work` | Static (`SSG`) | Numbered list of portfolio projects with category & year | Hover/focus updates 3D stage accent; click navigates to `/work/[slug]` | Displays structured empty state message if `PROJECTS` is empty |
| `/work/[slug]` | Static (`generateStaticParams`) | Case study detail (summary, challenge, role, stack, outcome, links) | Back link to `/work`, next-project link, optional external live/repo links | Calls Next.js `notFound()` (`src/app/not-found.tsx`) for unknown slugs |
| `/about` | Static (`SSG`) | Personal narrative, Depok base, education (UBSI, SMK Al-Basyariah), skills, and resume print/download action | Print/save resume trigger and link to `/contact` | Always populated from `PROFILE` |
| `/contact` | Static (`SSG`) | Direct `mailto:` channel, copy-email helper with status feedback, and external social links | `mailto:Rizkyartodanu@gmail.com`, GitHub, LinkedIn, copy button with `aria-live` confirmation | Graceful fallback if clipboard API is denied |
| `/certificates/<slug>.webp` | Static (`public/certificates/`) | Preview-only rasterized certificate pages (11 certs / 20 WebP pages, 1.89 MB total); raw PDFs stay out of `public/` | Rendered exclusively on watermarked `<canvas>` inside `CertificatePreviewModal` with download/print/context-menu disabled | Contract test (`tests/portfolio-contracts.test.ts`) verifies RIFF/WEBP headers and forbids raw `.pdf`/`.zip` files in `public/certificates/` |

## 2. Client State & Storage Contract

| Key | Storage | Allowed Values | Default | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `danu-portfolio-locale` | `window.localStorage` | `'id'` \| `'en'` | `'id'` | Validated via `parseLocale()`; invalid values fall back to `'id'` |
| `danu-portfolio-theme` | `window.localStorage` | `'light'` \| `'dark'` | `'light'` | Synced to `html[data-theme]` for Light/Dark palette and 3D shader lerping |

## 3. Typed Content Schema (`src/content/`)

### `Locale`

```ts
export type Locale = 'id' | 'en';
```

### `PortfolioProject`

```ts
export type FormationKey = 'atelier' | 'orbit' | 'prism' | 'arch' | 'triad';

export interface LocalizedProjectCopy {
  title: string;
  category: string;
  tagline: string;
  summary: string;
  challenge: string;
  outcome: string;
  role: string;
}

export interface PortfolioProject {
  slug: string;
  indexLabel: string;
  year: string;
  accentHex: string;
  secondaryHex: string;
  formationKey: FormationKey;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  copy: Record<Locale, LocalizedProjectCopy>;
}
```

## 4. Scene Preset Contract (`src/lib/scene-presets.ts`)

`resolveScenePreset(pathname: string, activeSlug?: string | null)` deterministically returns a `ScenePreset` object containing:
- `cameraPosition`: `[number, number, number]`
- `primaryAccent`: hex color string
- `secondaryAccent`: hex color string
- `shapes`: fixed-length array of 6 shape transform targets (`position`, `rotation`, `scale`) so R3F interpolates smoothly across every route without mounting or unmounting meshes.
