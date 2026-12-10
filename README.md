# Mochamad Danu Rizkyarto | Portfolio

Personal portfolio website of **Mochamad Danu Rizkyarto (Danu Rizkyarto)**, a Fullstack Web Developer (Laravel & React) and IT Infrastructure Technician based in Depok, West Java, Indonesia.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Three.js + React Three Fiber v9**, **Tailwind CSS v4**, and **Motion**.

## Key Features

- **Persistent 3D WebGL Stage**: A single `<Canvas>` mounted at the root layout renders 5 C1-continuous rounded-tube primitives with a custom GLSL gradient matcap shader. Hovering the hero name on `/` smoothly assembles the floating shapes into a bold 3D **`DR`** monogram using elastic spring physics.
- **Matcha Porcelain & Olive Graphite Dual Theme**: Light (`#f0f2ec` / `#334139`) and Dark (`#1e2420` / `#f0f2ec`) themes with self-hosted `Archivo Variable` and `JetBrains Mono` typography, film grain overlay, custom reticle cursor, and a frosted header bar on scroll.
- **Bilingual Support (`ID / EN`)**: Instant Indonesian and English switching across all routes, copy, case studies, and certificate metadata.
- **Interactive Retro Lanyard Badge (`/about`)**: Draggable pendulum-spring ID badge featuring a pixel-art portrait, 3D hover tilt, and interactive status readout.
- **Protected Certificate Preview Modal**: 7 curated technical certificates (16 high-resolution 2400px WebP pages) rendered on a watermarked HTML5 `<canvas>` with 1x/1.5x zoom toggle and multi-page navigation. Raw source PDFs are kept outside `public/` and never exposed for direct download.
- **Direct Real PDF CV Download**: One-click download of `CV-Mochamad-Danu-Rizkyarto.pdf` from `/about`.
- **Fast Client Navigation & Accessibility**: Idle route prefetching, crisp sub-200ms transitions, WCAG 2.2 AA contrast, keyboard support, and `prefers-reduced-motion` + non-WebGL fallbacks.

## Routes & Featured Work

- `/` - Hero introduction with 3D `DR` hover interaction, Featured Work showcase, Skills & Technologies grid, and studio footer.
- `/work` - Split editorial showcase with category filters (`all`, `web`, `research`, `infrastructure`):
  1. **SIMAIN Kemenperin** - Internal analytics and industrial statistics web platform for the Directorate General of Agro Industry, Ministry of Industry RI (Laravel 12, Inertia.js v2, React TypeScript, Tailwind CSS v4, Recharts, TanStack Table, Spatie RBAC, PhpSpreadsheet).
  2. **Trash Point** - Registered Indonesian Computer Program Copyright (`EC002025106317` / Reg. No. `000946578`) web application for waste education and management.
  3. **Prediksi Kategori BMI** - Published comparative machine learning study (Linear Regression, K-NN, Naive Bayes) in *Jurnal Media Informatika* Vol. 7(1), 2026.
  4. **Infrastruktur & Data Center** - Field engineering across LAN cabling, fiber-optic support, server racks, CCTV, and POS systems at PT Primatata Solusindo and Superindo.
- `/work/[slug]` - Static-generated case study detail pages covering challenge, role, stack, outcome, and proof links.
- `/about` - Interactive lanyard badge, real PDF CV download, professional experience, education, scientific publication, copyright achievements, and 7 curated certificates with canvas preview.
- `/contact` - Direct email (`Rizkyartodanu@gmail.com`) with one-click copy, GitHub (`@MassDann`), and LinkedIn.

## Tech Stack

- **Framework**: Next.js 16.5 (App Router, Turbopack) + React 19
- **Language**: TypeScript 5 (`strict: true`)
- **3D / WebGL**: Three.js, `@react-three/fiber` v9, `@react-three/drei` v10
- **Animation**: `motion` (`motion/react`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`) + self-hosted `@fontsource-variable/archivo` & `@fontsource-variable/jetbrains-mono`
- **Validation**: ESLint 9, `tsc --noEmit`, and Node.js native test runner (`node --test`) verifying content contracts, local assets, WebP preview headers, CV PDF integrity, and anti-em-dash rules

## Getting Started

### Prerequisites

- Node.js 20.9+ and npm 10+

### Installation & Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Validation & Production Build

```bash
npm run lint       # ESLint check
npm run typecheck  # TypeScript strict check
npm test           # Contract tests (content, i18n, 3D presets, local CV & WebP assets)
npm run build      # Production Next.js build (11 static routes)
npm run start      # Start production server
```

Or run the full pipeline at once:

```bash
npm run validate
```

## Project Structure

- `src/content/profile.ts` - Identity, experience, education, publications, curated certifications, skills, and social links
- `src/content/projects.ts` - Bilingual project showcase and case study data
- `src/content/dictionary.ts` - Bilingual (`id` / `en`) UI copy
- `src/lib/scene-presets.ts` - 3D formation presets for routes, menu overlay, and `DR` monogram hover
- `src/components/canvas/PersistentShapeStage.tsx` - Persistent R3F v9 3D scene and GLSL shader
- `src/components/shell/` - Header (`EditorialFrame`), `SiteFooter`, `CertificatePreviewModal`, `BackLink`, `CustomCursor`, `PreloaderCurtain`
- `src/components/views/` - Route views (`HomeView`, `WorkListView`, `ProjectDetailView`, `AboutView`, `ContactView`, `LanyardCard`, `ProjectArtwork`)
- `public/certificates/` - High-resolution preview-only WebP certificate pages
- `public/cv/` - Downloadable PDF resume (`CV-Mochamad-Danu-Rizkyarto.pdf`)
- `public/images/` - Pixel-art portrait asset for the lanyard badge
- `docs/doc-index.md` - Architecture decisions, interaction flows, route contracts, and design system documentation

## Contact

- **Email**: [Rizkyartodanu@gmail.com](mailto:Rizkyartodanu@gmail.com)
- **GitHub**: [@MassDann](https://github.com/MassDann)
- **LinkedIn**: [danu-rizkyarto](https://www.linkedin.com/in/danu-rizkyarto-0619493a8)
