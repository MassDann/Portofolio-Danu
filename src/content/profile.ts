export type Locale = 'id' | 'en';

export interface EducationItem {
  institution: string;
  level: Record<Locale, string>;
  focus: Record<Locale, string>;
}

export interface SocialChannel {
  label: string;
  handle: string;
  href: string;
}

export const PROFILE = {
  fullName: 'Mochamad Danu Rizkyarto',
  nickname: 'Danu',
  brandPrimary: 'danu',
  brandSecondary: 'mochamad danu rizkyarto',
  email: 'Rizyartodanu@gmail.com',
  githubUrl: 'https://github.com/MassDann',
  location: {
    id: 'Depok, Jawa Barat, Indonesia',
    en: 'Depok, West Java, Indonesia',
  },
  roleHeadline: {
    id: 'Desainer UI/UX, Desainer Visual & Pengembang Frontend Web',
    en: 'UI/UX Designer, Visual Designer & Frontend Web Developer',
  },
  education: [
    {
      institution: 'Universitas Bina Sarana Informatika',
      level: {
        id: 'Perguruan Tinggi',
        en: 'Higher Education',
      },
      focus: {
        id: 'Teknologi Informasi & Rekayasa Antarmuka Web',
        en: 'Information Technology & Web Interface Engineering',
      },
    },
    {
      institution: 'SMK Al-Basyariah',
      level: {
        id: 'Sekolah Menengah Kejuruan',
        en: 'Vocational High School',
      },
      focus: {
        id: 'Fondasi Komputasi & Desain Digital',
        en: 'Computing & Digital Design Foundations',
      },
    },
  ] satisfies EducationItem[],
  disciplines: {
    id: [
      'Arsitektur Frontend (Next.js, React, TypeScript)',
      'Desain Antarmuka & Sistem Desain (UI/UX, Figma, WCAG 2.2 AA)',
      'Interaksi WebGL & Motion Editorial (Three.js, R3F, Motion)',
      'Optimasi Performa & Tata Letak Responsif',
    ],
    en: [
      'Frontend Architecture (Next.js, React, TypeScript)',
      'Interface Design & Design Systems (UI/UX, Figma, WCAG 2.2 AA)',
      'WebGL Interactions & Editorial Motion (Three.js, R3F, Motion)',
      'Performance Optimization & Responsive Composition',
    ],
  },
  socials: [
    {
      label: 'GitHub',
      handle: '@MassDann',
      href: 'https://github.com/MassDann',
    },
    {
      label: 'Email',
      handle: 'Rizyartodanu@gmail.com',
      href: 'mailto:Rizyartodanu@gmail.com',
    },
  ] satisfies SocialChannel[],
} as const;

export function parseLocale(rawValue: string | null | undefined): Locale {
  return rawValue === 'en' ? 'en' : 'id';
}
