# Project Brief

## 1. Overview

`portofolio-danu` is the personal portfolio web application for **Mochamad Danu Rizkyarto (Danu)**, a multidisciplinary UI/UX designer and frontend developer based in Depok, West Java, Indonesia.

The project replaces an earlier single-page dark bento-grid prototype with a ground-up rebuild inspired by the interactive editorial and persistent 3D geometric mechanics of `itssharl.ee`, adapted to Danu's identity, academic background, and project showcase needs.

## 2. Audience and Core Goals

- **Primary Audience**: Hiring managers, design leads, engineering teams, and freelance clients evaluating Danu's frontend engineering execution and visual design sensibility.
- **Core Goals**:
  1. Deliver immediate single-screen clarity on who Danu is, what disciplines he practices, and how to inspect his work within one click.
  2. Demonstrate creative frontend craft through a persistent, high-frame-rate Three.js / React Three Fiber 3D stage that reacts smoothly to route changes and pointer interactions without harming Core Web Vitals or accessibility.
  3. Support instant bilingual switching (`ID` Bahasa Indonesia and `EN` English) across all navigation, biography, and project case studies.
  4. Keep all profile data and project case studies in strongly typed TypeScript modules so future updates require zero structural refactoring.

## 3. Owner Baseline Profile

- **Full Name**: Mochamad Danu Rizkyarto (`Danu Rizkyarto` / `Danu`)
- **Location**: Depok, West Java, Indonesia
- **Disciplines**: Web Development (Laravel, React, Python, PHP, JavaScript, MySQL), IT Infrastructure & Data Center (LAN, Fiber Optics, CCTV, Server Racks), Machine Learning Research
- **Education**:
  - Bina Sarana Informatika University — B.S. Information Technology, 7th Semester, GPA 3.91/4.00 (Sep 2023 – Present)
  - Al Basyariah Vocational High School, Bogor — Computer and Network Engineering (Jul 2018 – Jun 2021)
- **Primary Contact**: `Rizkyartodanu@gmail.com` | `+62 895-3327-93777` | `github.com/MassDann` | `linkedin.com/in/danu-rizkyarto-0619493a8`

## 4. In-Scope Surface

- Persistent root layout featuring `"Materializing shapes..."` preloader, persistent WebGL 3D geometric scene, fixed outer editorial navigation bar, fullscreen menu drawer, and `ID / EN` toggle.
- Five primary web application routes:
  1. `/` (Home)
  2. `/work` (Interactive Project Index)
  3. `/work/[slug]` (Project Case Study Detail)
  4. `/about` (Biography, Education, Capabilities, Printable Resume View)
  5. `/contact` (Direct Email and Social Links)

## 5. Explicit Non-Goals

- No backend database, CMS server, or authentication layer; content is version-controlled in TypeScript modules for zero-latency static delivery.
- No heavy 3D game-world physics engines or multi-megabyte GLTF room downloads; all 3D sculptures use procedural Three.js geometries and lightweight physical studio lighting.
