import type { Locale } from './profile.ts';

export type ProjectArtworkTheme = 'teal' | 'slate' | 'coral' | 'periwinkle';
export type ProjectFilterGroup = 'web' | 'research' | 'infrastructure';

export interface LocalizedProjectCopy {
  title: string;
  category: string;
  credentialBadge: string;
  tagline: string;
  summary: string;
  highlights: string[];
  challenge: string;
  outcome: string;
  role: string;
  proofLabel?: string;
}

export interface PortfolioProject {
  slug: string;
  indexLabel: string;
  year: string;
  filterGroup: ProjectFilterGroup;
  accentHex: string;
  secondaryHex: string;
  artworkTheme: ProjectArtworkTheme;
  previewImage?: string;
  previewPosition?: string;
  stack: string[];
  liveUrl?: string;
  certificateId?: string;
  repoUrl?: string;
  copy: Record<Locale, LocalizedProjectCopy>;
}

export const PROJECTS: readonly PortfolioProject[] = [
  {
    slug: 'simain-kemenperin',
    indexLabel: '01',
    year: '2026',
    filterGroup: 'web',
    accentHex: '#0E4D3C',
    secondaryHex: '#E8A33D',
    artworkTheme: 'slate',
    previewImage: '/images/projects/simain-kemenperin.png',
    stack: ['Laravel 12', 'Inertia.js v2', 'React & TypeScript', 'Tailwind CSS v4', 'Recharts', 'PhpSpreadsheet'],
    certificateId: 'kemenperin-magang-2026',
    copy: {
      id: {
        title: 'simain kemenperin',
        category: 'Enterprise Web App',
        credentialBadge: 'Ditjen Industri Agro, Kemenperin RI',
        tagline: 'Sistem informasi dan analitik statistik internal Direktorat Jenderal Industri Agro.',
        summary:
          'Pengembangan SIMAIN, aplikasi web internal Direktorat Jenderal Industri Agro, Kementerian Perindustrian RI untuk pemantauan kinerja dan statistik industri agro lintas direktorat. Mencakup data PDB triwulanan, ekspor-impor (HS Code dan negara), investasi, konsumsi energi, IKI, utilisasi, tenaga kerja, serta sinkronisasi e-Mon.',
        highlights: [
          'Arsitektur fullstack Laravel 12, Inertia.js v2, React TypeScript, Recharts, dan TanStack Table',
          'Import/export Excel tervalidasi (PhpSpreadsheet) dengan kontrol akses berbasis peran (RBAC)',
        ],
        challenge:
          'Menyatukan beragam dataset ekonomi dan operasional industri agro (PDB, Eksim per HS Code, Investasi, Energi, IKI, Tenaga Kerja) ke dalam satu dasbor terpadu yang cepat, aman, dan mendukung unggah/unduh laporan Excel terstruktur.',
        outcome:
          'Platform analitik internal yang dipakai lintas direktorat dengan otentikasi berbasis peran (Spatie Permission), grafik interaktif, serta alur impor dan ekspor laporan Excel yang lebih ringkas.',
        role: 'Web Development Intern, Ditjen Industri Agro',
        proofLabel: 'sertifikat magang',
      },
      en: {
        title: 'simain kemenperin',
        category: 'Enterprise Web App',
        credentialBadge: 'DG of Agro Industry, Kemenperin RI',
        tagline: 'Internal analytics and management platform for the Directorate General of Agro Industry.',
        summary:
          'Developed SIMAIN, an internal web platform for the Directorate General of Agro Industry at Indonesia’s Ministry of Industry covering multi-directorate industrial statistics, including quarterly GDP (PDB), HS-code export-import data, investments, energy consumption, IKI, utilization, workforce metrics, and e-Mon sync.',
        highlights: [
          'Fullstack Laravel 12, Inertia.js v2, React TypeScript, Recharts, and TanStack Table',
          'Validated Excel import/export pipelines (PhpSpreadsheet) and role-based access control (RBAC)',
        ],
        challenge:
          'Consolidating heterogeneous macroeconomic and directorate datasets (GDP, HS-code trade, investments, energy, IKI, workforce) into a unified, secure dashboard supporting high-volume Excel reporting.',
        outcome:
          'Delivered an internal analytics platform used across directorates with role-based access (Spatie Permission), interactive charts, and streamlined Excel ingestion and export.',
        role: 'Web Development Intern, DG of Agro Industry',
        proofLabel: 'internship certificate',
      },
    },
  },
  {
    slug: 'trash-point-web-app',
    indexLabel: '02',
    year: '2025',
    filterGroup: 'web',
    accentHex: '#133F32',
    secondaryHex: '#E8A33D',
    artworkTheme: 'teal',
    previewImage: '/images/projects/trash-point.png',
    stack: ['PHP', 'Laravel', 'JavaScript', 'MySQL', 'Web App'],
    certificateId: 'haki-trash-point-2025',
    repoUrl: 'https://github.com/MassDann/TrashPoint',
    copy: {
      id: {
        title: 'trash point',
        category: 'Registered Web App (HKI)',
        credentialBadge: 'HKI EC002025106317',
        tagline: 'Aplikasi edukasi & pengelolaan sampah berbasis web terdaftar Hak Cipta.',
        summary:
          'Sebagai Co-creator merancang dan membangun "Trash Point", aplikasi edukasi dan pengelolaan sampah berbasis web yang tercatat secara resmi sebagai Hak Cipta Program Komputer Indonesia (EC002025106317 / No. 000946578) dengan pemegang hak cipta Universitas Bina Sarana Informatika.',
        highlights: [
          'Tercatat resmi DJKI Kemenkum RI (No. Pencatatan 000946578)',
          'Menggabungkan edukasi pemilahan dan pencatatan pengelolaan sampah',
        ],
        challenge:
          'Menyajikan edukasi pemilahan sampah sekaligus alur pencatatan pengelolaan sampah yang sederhana sehingga mudah diakses oleh masyarakat umum dan lingkungan kampus.',
        outcome:
          'Resmi tercatat sebagai Hak Cipta Program Komputer pada Agustus 2025 (No. Pencatatan 000946578).',
        role: 'Co-creator & Web Developer',
        proofLabel: 'surat hki resmi',
      },
      en: {
        title: 'trash point',
        category: 'Registered Web App (HKI)',
        credentialBadge: 'Copyright EC002025106317',
        tagline: 'Copyright-registered web application for waste education and management.',
        summary:
          'Co-created "Trash Point", a web-based waste education and management platform officially registered as an Indonesian Computer Program Copyright (EC002025106317 / Reg. No. 000946578), held by Bina Sarana Informatika University.',
        highlights: [
          'Officially registered Indonesian computer program copyright (No. 000946578)',
          'Combines waste sorting literacy with practical web tracking workflows',
        ],
        challenge:
          'Combining environmental literacy with practical waste-tracking workflows in an approachable web interface for students and community members.',
        outcome:
          'Successfully launched and awarded official Indonesian intellectual property registration in August 2025.',
        role: 'Co-creator & Web Developer',
        proofLabel: 'copyright certificate',
      },
    },
  },
  {
    slug: 'prediksi-bmi-machine-learning',
    indexLabel: '03',
    year: '2026',
    filterGroup: 'research',
    accentHex: '#17231E',
    secondaryHex: '#E8A33D',
    artworkTheme: 'periwinkle',
    previewImage: '/images/projects/prediksi-bmi-jumin.png',
    stack: ['Python', 'Linear Regression', 'K-NN', 'Naive Bayes', 'Data Science'],
    liveUrl: 'https://ejournal.sisfokomtek.org/index.php/jumin/article/view/7842',
    copy: {
      id: {
        title: 'prediksi kategori bmi',
        category: 'Machine Learning Research',
        credentialBadge: 'DOI 10.55338 / JUMIN 2026',
        tagline: 'Publikasi komparasi Linear Regression, K-NN, dan Naive Bayes (JUMIN 2026).',
        summary:
          'Penelitian dan publikasi ilmiah pada Jurnal Media Informatika Vol. 7(1), hal. 1–7 (DOI: 10.55338/jumin.v7i1.7842) bersama A. W. Firdaus dan R. Rachma Putri mengenai evaluasi komparatif tiga algoritma machine learning untuk memprediksi kategori Body Mass Index (BMI).',
        highlights: [
          'Terbit di Jurnal Media Informatika Vol. 7(1), hal. 1–7 (2026)',
          'Evaluasi komparatif 3 algoritma ML (Linear Regression, K-NN, Naive Bayes)',
        ],
        challenge:
          'Membandingkan ketepatan klasifikasi dan kestabilan model antara pendekatan regresi linier, berbasis jarak (K-NN), dan probabilistik (Naive Bayes) pada dataset kategori BMI secara objektif.',
        outcome:
          'Hasil evaluasi komparatif diterbitkan pada Jurnal Media Informatika Vol. 7(1) tahun 2026.',
        role: 'Co-author & Python Researcher',
        proofLabel: 'buka jurnal',
      },
      en: {
        title: 'bmi ml comparison',
        category: 'Machine Learning Research',
        credentialBadge: 'DOI 10.55338 / JUMIN 2026',
        tagline: 'Published journal study comparing Linear Regression, K-NN, and Naive Bayes.',
        summary:
          'Co-authored peer-reviewed paper in Jurnal Media Informatika, Vol. 7(1), pp. 1–7 (DOI: 10.55338/jumin.v7i1.7842) evaluating Linear Regression, K-Nearest Neighbors (K-NN), and Naive Bayes for BMI category prediction.',
        highlights: [
          'Published in Jurnal Media Informatika Vol. 7(1), pp. 1–7 (2026)',
          'Benchmarked Linear Regression, K-NN, and Naive Bayes in Python',
        ],
        challenge:
          'Benchmarking predictive accuracy and classification consistency across linear, distance-based, and probabilistic models on structured BMI data.',
        outcome:
          'Published reproducible comparative evaluation findings in Jurnal Media Informatika in 2026.',
        role: 'Co-author & Python Researcher',
        proofLabel: 'open journal',
      },
    },
  },
  {
    slug: 'infrastruktur-datacenter-lan',
    indexLabel: '04',
    year: '2023',
    filterGroup: 'infrastructure',
    accentHex: '#0E4D3C',
    secondaryHex: '#DCE8DD',
    artworkTheme: 'coral',
    previewImage: '/images/projects/infrastruktur-datacenter.jpg',
    previewPosition: '50% 42%',
    stack: ['LAN Infrastructure', 'Fiber Optics', 'Server Racks', 'CCTV'],
    copy: {
      id: {
        title: 'infrastruktur & data center',
        category: 'IT Infrastructure',
        credentialBadge: 'PT Primatata Solusindo',
        tagline: 'Implementasi jaringan LAN, fiber optik, server rack, dan sistem CCTV.',
        summary:
          'Menangani pekerjaan lapangan sebagai IT Infrastructure & Data Center Technician di PT Primatata Solusindo (2022–2023), mencakup instalasi jaringan fisik LAN, penarikan jalur fiber optik, pemasangan rak server di ruang data center, serta instalasi sistem CCTV.',
        highlights: [
          'Instalasi LAN, terminasi/uji kabel, dukungan backbone fiber optik, dan rak server',
          'Pemasangan sistem CCTV dan troubleshooting perangkat keras/jaringan untuk tekan downtime',
        ],
        challenge:
          'Menjaga keandalan konektivitas jaringan lokal dan backbone serta mendiagnosis gangguan perangkat keras secepat mungkin guna menekan downtime operasional klien.',
        outcome:
          'Berhasil menuntaskan instalasi infrastruktur LAN, terminasi dan pengujian kabel, pemasangan rak server, dukungan jalur fiber optik, serta pemasangan sistem CCTV di berbagai lokasi klien.',
        role: 'IT Infrastructure & Data Center Technician',
      },
      en: {
        title: 'it infra & data center',
        category: 'IT Infrastructure',
        credentialBadge: 'PT Primatata Solusindo',
        tagline: 'Hands-on LAN deployment, fiber-optic support, server racks, and CCTV.',
        summary:
          'Hands-on field engineering as an IT Infrastructure & Data Center Technician at PT Primatata Solusindo (2022–2023), covering enterprise LAN deployment, fiber-optic backbone cabling, server rack installation, and CCTV systems.',
        highlights: [
          'LAN deployment, cable termination/testing, fiber-optic support, and server racks',
          'CCTV installation and rapid hardware/network fault isolation to cut downtime',
        ],
        challenge:
          'Ensuring resilient physical network connectivity and rapid hardware/network fault isolation to minimize operational downtime across client sites.',
        outcome:
          'Delivered end-to-end LAN cabling and termination, fiber-optic backbone support, server rack installations, and reliable CCTV deployments across client sites.',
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
