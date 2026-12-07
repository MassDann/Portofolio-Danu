import type { Locale } from './profile.ts';

export type ProjectArtworkTheme = 'teal' | 'slate' | 'coral' | 'periwinkle';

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
  artworkTheme: ProjectArtworkTheme;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  copy: Record<Locale, LocalizedProjectCopy>;
}

export const PROJECTS: readonly PortfolioProject[] = [
  {
    slug: 'danu-interactive-3d-studio',
    indexLabel: '01',
    year: '2026',
    accentHex: '#6efbd0',
    secondaryHex: '#8fa8ff',
    artworkTheme: 'slate',
    stack: ['Next.js 16', 'React 19', 'Three.js / R3F', 'GLSL Shader'],
    repoUrl: 'https://github.com/MassDann/Portofolio-Danu',
    copy: {
      id: {
        title: 'danu identity',
        category: 'Branding & WebGL',
        tagline: 'Identitas modular dan panggung 3D GLSL lintas halaman.',
        summary:
          'Perancangan identitas personal modular sekaligus arsitektur portofolio interaktif berbasis Three.js dan shader matcap gradien yang merespons kursor, tema terang/gelap, dan perpindahan rute tanpa reload kanvas.',
        challenge:
          'Menyatukan estetika desain grafis yang bersih dengan shader 3D organik berkinerja tinggi di perangkat desktop maupun seluler.',
        outcome:
          'Panggung WebGL persisten dengan 5 bentuk tubular prosedural, transisi monogram saat hover, mode gelap/terang, serta kepatuhan kontras WCAG AA.',
        role: 'Desainer & Pengembang Utama',
      },
      en: {
        title: 'danu identity',
        category: 'Branding & WebGL',
        tagline: 'Modular personal identity and cross-route GLSL 3D stage.',
        summary:
          'Modular personal brand identity and interactive portfolio architecture built with Three.js and custom gradient matcap shaders reacting smoothly to cursor movement, dual themes, and route transitions.',
        challenge:
          'Balancing restrained graphic design typography with high-frame-rate procedural 3D organic tubes across desktop and mobile viewports.',
        outcome:
          'Persistent WebGL stage featuring 5 procedural tubes, interactive hover monogram assembly, dual Light/Dark themes, and WCAG AA legibility.',
        role: 'Lead Designer & Developer',
      },
    },
  },
  {
    slug: 'arsitektur-ecommerce-modular',
    indexLabel: '02',
    year: '2026',
    accentHex: '#52c2b6',
    secondaryHex: '#b4f8dc',
    artworkTheme: 'teal',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'REST API'],
    copy: {
      id: {
        title: 'arsitektur e-commerce',
        category: 'Pengembangan Fullstack',
        tagline: 'Alur katalog dan checkout cepat dengan fokus kejelasan transaksi.',
        summary:
          'Perancangan ulang antarmuka dan arsitektur frontend platform e-commerce agar penjelajahan katalog, penyaringan varian produk, dan proses checkout terasa ringan di perangkat seluler maupun desktop.',
        challenge:
          'Mengurangi friksi navigasi berlapis dan mencegah pergeseran tata letak saat pengguna memfilter ratusan SKU produk.',
        outcome:
          'Struktur komponen katalog modular, hierarki harga dan status stok kontras tinggi, serta alur checkout ringkas tanpa langkah berulang.',
        role: 'Arsitek Frontend & Desainer UI/UX',
      },
      en: {
        title: 'modular e-commerce',
        category: 'Fullstack Development',
        tagline: 'Streamlined catalog discovery, cart state, and high-clarity checkout.',
        summary:
          'End-to-end storefront architecture and interface design focused on low-friction product discovery, variant filtering, and responsive checkout across mobile and desktop viewports.',
        challenge:
          'Eliminating multi-step navigation friction and layout shifts while filtering dense product catalogs over variable mobile connections.',
        outcome:
          'Modular storefront component boundaries, WCAG AA pricing and inventory hierarchy, and a concise single-flow checkout.',
        role: 'Frontend Architect & UI/UX Designer',
      },
    },
  },
  {
    slug: 'dasbor-analitik-keuangan',
    indexLabel: '03',
    year: '2026',
    accentHex: '#93a8ff',
    secondaryHex: '#ffb5d1',
    artworkTheme: 'periwinkle',
    stack: ['React', 'TypeScript', 'Design Tokens', 'Data Visualization'],
    copy: {
      id: {
        title: 'dasbor keuangan',
        category: 'Desain UI/UX',
        tagline: 'Sistem visualisasi arus kas dan laporan transaksi berketelitian tinggi.',
        summary:
          'Eksplorasi desain antarmuka untuk pemantauan arus kas harian, rekonsiliasi kategori pengeluaran, dan pembacaan metrik keuangan tanpa membebani mata pengguna.',
        challenge:
          'Menyajikan tabel transaksi padat dan ringkasan tren bulanan dalam satu ruang kerja tanpa mengandalkan warna semata.',
        outcome:
          'Sistem tipografi numerik tabular presisi, indikator tren berlapis ikon dan label, serta navigasi keyboard penuh.',
        role: 'Desainer Sistem UI/UX',
      },
      en: {
        title: 'financial workspace',
        category: 'UI/UX Design',
        tagline: 'High-legibility cashflow visualization and transaction ledger interface.',
        summary:
          'Interface design system crafted for daily cashflow monitoring, expense categorization, and clear financial reporting without visual fatigue.',
        challenge:
          'Presenting dense transaction ledgers and monthly trend summaries in one workspace without relying on color alone.',
        outcome:
          'Precision tabular typography, dual icon-and-label status cues, and full keyboard operability for rapid ledger inspection.',
        role: 'UI/UX Systems Designer',
      },
    },
  },
  {
    slug: 'identitas-web-agensi-kreatif',
    indexLabel: '04',
    year: '2025',
    accentHex: '#ffa3b5',
    secondaryHex: '#f5ff93',
    artworkTheme: 'coral',
    stack: ['React', 'Motion', 'Tailwind CSS', 'Responsive Grid'],
    copy: {
      id: {
        title: 'portofolio agensi',
        category: 'Pengembangan Frontend',
        tagline: 'Tipografi editorial ekspresif dengan koreografi transisi terukur.',
        summary:
          'Pengembangan situs showcase untuk studio kreatif yang memadukan komposisi tipografi lebar, transisi halaman halus, dan kurasi studi kasus berfokus hasil.',
        challenge:
          'Menjaga keseimbangan antara ekspresi gerak yang berkarakter dengan kecepatan muat halaman dan dukungan reduced-motion.',
        outcome:
          'Koreografi animasi masuk di bawah 450ms, struktur HTML semantik bersih, dan tata letak adaptif dari 360px hingga monitor lebar.',
        role: 'Pengembang Frontend Kreatif',
      },
      en: {
        title: 'creative studio web',
        category: 'Frontend Development',
        tagline: 'Expressive extended typography paired with disciplined motion choreography.',
        summary:
          'Web showcase crafted for a digital studio combining extended editorial composition, fluid route transitions, and outcome-driven case study storytelling.',
        challenge:
          'Balancing expressive motion character with fast initial paint times and strict reduced-motion accessibility compliance.',
        outcome:
          'Sub-450ms staggered entry choreography, clean semantic HTML landmarks, and adaptive composition across 360px to widescreen displays.',
        role: 'Creative Frontend Developer',
      },
    },
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAdjacentProject(slug: string): PortfolioProject | undefined {
  if (PROJECTS.length === 0) return undefined;
  const currentIndex = PROJECTS.findIndex((project) => project.slug === slug);
  if (currentIndex === -1) return PROJECTS[0];
  return PROJECTS[(currentIndex + 1) % PROJECTS.length];
}
