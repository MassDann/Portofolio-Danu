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
    slug: 'dto-kemenperin-web-app',
    indexLabel: '01',
    year: '2026',
    accentHex: '#86be9e',
    secondaryHex: '#c9ebd8',
    artworkTheme: 'slate',
    stack: ['Laravel', 'React', 'PHP', 'JavaScript', 'MySQL'],
    liveUrl: 'https://drive.google.com/file/d/1iuIlYU-rzIkcjlDOken-H0UFPEeQfDAK/view',
    copy: {
      id: {
        title: 'dto kemenperin app',
        category: 'Web Development',
        tagline: 'Aplikasi web internal Digital Transformation Office Kementerian Perindustrian.',
        summary:
          'Pengembangan aplikasi web internal untuk Digital Transformation Office (DTO) di Kementerian Perindustrian guna mendukung efisiensi operasional internal serta inisiatif transformasi digital instansi.',
        challenge:
          'Menyatukan kebutuhan alur kerja operasional internal yang terstruktur dengan antarmuka web modern yang cepat, aman, dan mudah digunakan oleh staf lintas divisi.',
        outcome:
          'Arsitektur fullstack berbasis Laravel untuk backend API dan pengelolaan data serta React untuk antarmuka frontend yang responsif selama periode magang Agustus–November 2026.',
        role: 'Web Development Intern — DTO Kemenperin',
      },
      en: {
        title: 'dto kemenperin app',
        category: 'Web Development',
        tagline: 'Internal web application for the Ministry of Industry Digital Transformation Office.',
        summary:
          'Built an internal web application for the Digital Transformation Office (DTO) at Indonesia’s Ministry of Industry to streamline internal operations and support agency-wide digital transformation initiatives.',
        challenge:
          'Translating structured institutional workflows into a clean, reliable web interface with clear separation between server business logic and interactive client views.',
        outcome:
          'Delivered a Laravel backend paired with a responsive React frontend during the August–November 2026 internship term.',
        role: 'Web Development Intern — Ministry of Industry (DTO)',
      },
    },
  },
  {
    slug: 'trash-point-web-app',
    indexLabel: '02',
    year: '2025',
    accentHex: '#6ea88d',
    secondaryHex: '#d3ebd9',
    artworkTheme: 'teal',
    stack: ['PHP', 'Laravel', 'JavaScript', 'MySQL', 'Web App'],
    liveUrl: 'https://drive.google.com/file/d/1NXdnSXfr91YMQyxOogglqL-WCiVkWkaQ/view',
    copy: {
      id: {
        title: 'trash point',
        category: 'Registered Web App (HKI)',
        tagline: 'Aplikasi edukasi & pengelolaan sampah berbasis web terdaftar Hak Cipta.',
        summary:
          'Sebagai Co-creator merancang dan membangun "Trash Point", aplikasi edukasi dan pengelolaan sampah berbasis web yang tercatat secara resmi sebagai Hak Cipta Program Komputer Indonesia (EC002025106317 / No. 000946578) dengan pemegang hak cipta Universitas Bina Sarana Informatika.',
        challenge:
          'Menyajikan edukasi pemilahan sampah sekaligus alur pencatatan pengelolaan sampah yang sederhana sehingga mudah diakses oleh masyarakat umum dan lingkungan kampus.',
        outcome:
          'Berhasil diterbitkan dan memperoleh sertifikat pencatatan Hak Cipta resmi pada Agustus 2025 sebagai karya perangkat lunak terverifikasi.',
        role: 'Co-creator & Web Developer',
      },
      en: {
        title: 'trash point',
        category: 'Registered Web App (HKI)',
        tagline: 'Copyright-registered web application for waste education and management.',
        summary:
          'Co-created "Trash Point", a web-based waste education and management platform officially registered as an Indonesian Computer Program Copyright (EC002025106317 / Reg. No. 000946578), held by Bina Sarana Informatika University.',
        challenge:
          'Combining environmental literacy with practical waste-tracking workflows in an approachable web interface for students and community members.',
        outcome:
          'Successfully launched and awarded official Indonesian intellectual property registration in August 2025.',
        role: 'Co-creator & Web Developer',
      },
    },
  },
  {
    slug: 'prediksi-bmi-machine-learning',
    indexLabel: '03',
    year: '2026',
    accentHex: '#94a8b8',
    secondaryHex: '#e3e87d',
    artworkTheme: 'periwinkle',
    stack: ['Python', 'Linear Regression', 'K-NN', 'Naive Bayes', 'Data Science'],
    liveUrl: 'https://doi.org/10.55338/jumin.v7i1.7842',
    copy: {
      id: {
        title: 'prediksi kategori bmi',
        category: 'Machine Learning Research',
        tagline: 'Publikasi komparasi Linear Regression, K-NN, dan Naive Bayes (JUMIN 2026).',
        summary:
          'Penelitian dan publikasi ilmiah pada Jurnal Media Informatika Vol. 7(1), hal. 1–7 (DOI: 10.55338/jumin.v7i1.7842) bersama A. W. Firdaus dan R. Rachma Putri mengenai evaluasi komparatif tiga algoritma machine learning untuk memprediksi kategori Body Mass Index (BMI).',
        challenge:
          'Membandingkan ketepatan klasifikasi dan kestabilan model antara pendekatan regresi linier, berbasis jarak (K-NN), dan probabilistik (Naive Bayes) pada dataset kategori BMI secara objektif.',
        outcome:
          'Menghasilkan analisis komparatif terukur yang dipublikasikan secara resmi pada jurnal ilmiah bereputasi nasional tahun 2026.',
        role: 'Co-author & Python Researcher',
      },
      en: {
        title: 'bmi ml comparison',
        category: 'Machine Learning Research',
        tagline: 'Published journal study comparing Linear Regression, K-NN, and Naive Bayes.',
        summary:
          'Co-authored peer-reviewed paper in Jurnal Media Informatika, Vol. 7(1), pp. 1–7 (DOI: 10.55338/jumin.v7i1.7842) evaluating Linear Regression, K-Nearest Neighbors (K-NN), and Naive Bayes for BMI category prediction.',
        challenge:
          'Benchmarking predictive accuracy and classification consistency across linear, distance-based, and probabilistic models on structured BMI data.',
        outcome:
          'Published reproducible comparative evaluation findings in Jurnal Media Informatika in 2026.',
        role: 'Co-author & Python Researcher',
      },
    },
  },
  {
    slug: 'infrastruktur-datacenter-lan',
    indexLabel: '04',
    year: '2023',
    accentHex: '#ec8a68',
    secondaryHex: '#f3f6be',
    artworkTheme: 'coral',
    stack: ['LAN Infrastructure', 'Fiber Optics', 'Server Racks', 'CCTV', 'POS Systems'],
    copy: {
      id: {
        title: 'infrastruktur & data center',
        category: 'IT Infrastructure',
        tagline: 'Implementasi jaringan LAN, fiber optik, server rack, dan sistem CCTV.',
        summary:
          'Pengalaman lapangan intensif sebagai IT Infrastructure & Data Center Technician di PT Primatata Solusindo (2022–2023) serta magang Teknik Komputer & Jaringan di Superindo (2020) menangani deployment fisik jaringan, data center, CCTV, hingga sistem kasir POS.',
        challenge:
          'Menjaga keandalan konektivitas jaringan lokal dan backbone serta mendiagnosis gangguan perangkat keras secepat mungkin guna menekan downtime operasional klien.',
        outcome:
          'Berhasil menuntaskan instalasi infrastruktur LAN, terminasi & pengujian kabel, pemasangan rak server, dukungan jalur fiber optik, serta perawatan sistem CCTV dan POS di berbagai lokasi.',
        role: 'IT Infrastructure & Data Center Technician',
      },
      en: {
        title: 'it infra & data center',
        category: 'IT Infrastructure',
        tagline: 'Hands-on LAN deployment, fiber-optic support, server racks, and CCTV.',
        summary:
          'Hands-on field engineering as an IT Infrastructure & Data Center Technician at PT Primatata Solusindo (2022–2023) and Computer & Network Engineering Intern at Superindo (2020), covering enterprise LAN, server racks, CCTV, and POS maintenance.',
        challenge:
          'Ensuring resilient physical network connectivity and rapid hardware/network fault isolation to minimize operational downtime across client sites.',
        outcome:
          'Delivered end-to-end LAN cabling and termination, fiber-optic backbone support, server rack installations, and uninterrupted CCTV & POS operations.',
        role: 'IT Infrastructure & Data Center Technician',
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
