export type Locale = 'id' | 'en';

export interface EducationItem {
  institution: string;
  period: Record<Locale, string>;
  degree: Record<Locale, string>;
  detail: Record<Locale, string>;
}

export interface ExperienceItem {
  organization: string;
  role: Record<Locale, string>;
  period: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
}

export interface OrganizationItem {
  organization: string;
  role: Record<Locale, string>;
  period: Record<Locale, string>;
  summary: Record<Locale, string>;
}

export interface PublicationItem {
  citation: string;
  doiUrl: string;
  year: string;
}

export interface AchievementItem {
  title: Record<Locale, string>;
  period: Record<Locale, string>;
  detail: Record<Locale, string>;
  certificateId?: string;
}

export interface CertificationItem {
  id: string;
  title: Record<Locale, string>;
  issuer: string;
  date: Record<Locale, string>;
  credentialNote: Record<Locale, string>;
  previewPages: readonly string[];
}

export interface SkillGroup {
  label: Record<Locale, string>;
  items: string[];
}

export interface SocialChannel {
  label: string;
  handle: string;
  href: string;
}

export const PROFILE = {
  fullName: 'Mochamad Danu Rizkyarto',
  displayName: 'Danu Rizkyarto',
  nickname: 'Danu',
  brandPrimary: 'danu',
  brandSecondary: 'mochamad danu rizkyarto',
  email: 'Rizkyartodanu@gmail.com',
  photoUrl: '/images/danu-portrait.jpg',
  githubUrl: 'https://github.com/MassDann',
  linkedinUrl: 'https://www.linkedin.com/in/danu-rizkyarto-0619493a8',
  location: {
    id: 'Depok, Jawa Barat, Indonesia',
    en: 'Depok, West Java, Indonesia',
  },
  languages: {
    id: 'Bahasa Indonesia (Asli) | Bahasa Inggris (Menengah)',
    en: 'Indonesian (Native) | English (Intermediate)',
  },
  education: [
    {
      institution: 'Universitas Bina Sarana Informatika',
      period: {
        id: 'September 2023 – Sekarang',
        en: 'September 2023 – Present',
      },
      degree: {
        id: 'S1 Teknologi Informasi, Semester 7 (Berjalan)',
        en: "Bachelor's Degree in Information Technology, 7th Semester (In Progress)",
      },
      detail: {
        id: 'IPK: 3.91 / 4.00',
        en: 'GPA: 3.91 / 4.00',
      },
    },
    {
      institution: 'SMK Al-Basyariah, Bogor',
      period: {
        id: 'Juli 2018 – Juni 2021',
        en: 'July 2018 – June 2021',
      },
      degree: {
        id: 'Teknik Komputer dan Jaringan',
        en: 'Computer and Network Engineering',
      },
      detail: {
        id: 'Fokus infrastruktur jaringan, perakitan perangkat keras, dan sistem komputer.',
        en: 'Focused on network infrastructure, hardware systems, and computer engineering.',
      },
    },
  ] satisfies EducationItem[],
  experience: [
    {
      organization: 'Kementerian Perindustrian RI (Ditjen Industri Agro)',
      role: {
        id: 'Web Development Intern (SIMAIN)',
        en: 'Web Development Intern (SIMAIN)',
      },
      period: {
        id: 'Agustus 2026 – November 2026',
        en: 'August 2026 – November 2026',
      },
      highlights: {
        id: [
          'Mengembangkan aplikasi web internal SIMAIN untuk Direktorat Jenderal Industri Agro guna pemantauan statistik industri (PDB, Ekspor–Impor HS Code, Investasi, Konsumsi Energi, IKI, Utilisasi, dan Tenaga Kerja) serta pelaporan kinerja.',
          'Membangun fitur fullstack dengan Laravel 12, Inertia.js v2, React TypeScript, Tailwind CSS v4, Recharts, TanStack Table, kontrol akses RBAC, serta import/export Excel (PhpSpreadsheet).',
        ],
        en: [
          'Developed SIMAIN, an internal web platform for the Directorate General of Agro Industry covering industrial statistics (GDP, HS-code trade, investments, energy, IKI, utilization, workforce) and performance reporting.',
          'Engineered fullstack modules with Laravel 12, Inertia.js v2, React TypeScript, Tailwind CSS v4, Recharts, TanStack Table, RBAC access control, and PhpSpreadsheet Excel pipelines.',
        ],
      },
    },
    {
      organization: 'PT Primatata Solusindo',
      role: {
        id: 'IT Infrastructure & Data Center Technician (Freelance Harian)',
        en: 'IT Infrastructure & Data Center Technician (Daily Freelance)',
      },
      period: {
        id: 'Januari 2022 – Juni 2023',
        en: 'January 2022 – June 2023',
      },
      highlights: {
        id: [
          'Memasang dan memelihara infrastruktur LAN di lokasi klien serta ruang data center.',
          'Melakukan terminasi, pengujian, dan troubleshooting kabel jaringan serta membantu penarikan kabel fiber optik untuk koneksi backbone.',
          'Memasang rak server (server rack) dan sistem CCTV sesuai kebutuhan teknis lokasi, serta menangani gangguan hardware dan jaringan untuk meminimalkan downtime.',
        ],
        en: [
          'Installed and maintained LAN infrastructure across client sites and data centers.',
          'Terminated, tested, and troubleshot network cables, and supported fiber-optic cabling for backbone connectivity.',
          'Installed server racks and CCTV systems per site requirements, diagnosing hardware and network faults to minimize downtime.',
        ],
      },
    },
    {
      organization: 'Superindo',
      role: {
        id: 'Computer and Network Engineering Intern',
        en: 'Computer and Network Engineering Intern',
      },
      period: {
        id: 'Januari 2020 – Maret 2020',
        en: 'January 2020 – March 2020',
      },
      highlights: {
        id: [
          'Memelihara sistem CCTV untuk memastikan cakupan pemantauan tanpa gangguan.',
          'Menangani pemeliharaan komputer kasir Point-of-Sale (POS) dan troubleshooting hardware/software perangkat TI toko.',
        ],
        en: [
          'Maintained CCTV systems to ensure uninterrupted surveillance coverage.',
          'Serviced point-of-sale (POS) cashier systems and troubleshot store IT hardware and software faults.',
        ],
      },
    },
  ] satisfies ExperienceItem[],
  leadership: [
    {
      organization: 'Himpunan Mahasiswa Teknologi Informasi (HMTI)',
      role: {
        id: 'Ketua Bidang Pengembangan Sumber Daya Manusia (PSDM)',
        en: 'Head of Human Resource Development (PSDM)',
      },
      period: {
        id: 'Maret 2025 – Maret 2026',
        en: 'March 2025 – March 2026',
      },
      summary: {
        id: 'Memimpin program pengembangan anggota serta mengoordinasikan rekrutmen dan pelatihan anggota baru organisasi.',
        en: 'Led member development programs and coordinated recruitment and onboarding training for new association members.',
      },
    },
    {
      organization: 'BTN JAKIM',
      role: {
        id: 'Refreshment Volunteer',
        en: 'Refreshment Volunteer',
      },
      period: {
        id: '13–14 Juni 2026',
        en: '13–14 June 2026',
      },
      summary: {
        id: 'Membantu distribusi konsumsi dan koordinasi logistik acara.',
        en: 'Supported refreshment distribution and event logistics coordination.',
      },
    },
  ] satisfies OrganizationItem[],
  publications: [
    {
      citation:
        'Firdaus, A. W., Danu Rizkyarto, M., & Rachma Putri, R. (2026). Perbandingan Linear Regression, K-NN, dan Naive Bayes untuk Prediksi Kategori BMI. Jurnal Media Informatika, 7(1), 1–7.',
      doiUrl: 'https://doi.org/10.55338/jumin.v7i1.7842',
      year: '2026',
    },
  ] satisfies PublicationItem[],
  certifications: [
    {
      id: 'kemenperin-magang-2026',
      title: {
        id: 'Sertifikat Magang, Direktorat Jenderal Industri Agro',
        en: 'Internship Certificate, Directorate General of Agro Industry',
      },
      issuer: 'Kementerian Perindustrian Republik Indonesia',
      date: { id: '19 November 2026', en: '19 November 2026' },
      credentialNote: {
        id: 'No. 265/IA.1/HM/XI/2026 (Periode 18 Agu – 18 Nov 2026)',
        en: 'No. 265/IA.1/HM/XI/2026 (Term 18 Aug – 18 Nov 2026)',
      },
      previewPages: ['/certificates/kemenperin-magang-2026.webp'],
    },
    {
      id: 'btn-jakim-2026',
      title: {
        id: 'Volunteer Certificate of Appreciation: BTN Jakarta International Marathon 2026',
        en: 'Volunteer Certificate of Appreciation: BTN Jakarta International Marathon 2026',
      },
      issuer: 'Bank BTN / Pemprov DKI Jakarta / World Athletics Elite Label',
      date: { id: '13–14 Juni 2026', en: '13–14 June 2026' },
      credentialNote: {
        id: 'Monumen Nasional – Gelora Bung Karno',
        en: 'National Monument – Gelora Bung Karno',
      },
      previewPages: ['/certificates/btn-jakim-2026.webp'],
    },
    {
      id: 'opencv-bootcamp-2026',
      title: {
        id: 'OpenCV Bootcamp: Certificate of Excellence',
        en: 'OpenCV Bootcamp: Certificate of Excellence',
      },
      issuer: 'OpenCV University (OpenCV.org)',
      date: { id: '5 April 2026', en: '5 April 2026' },
      credentialNote: {
        id: 'Nilai 100% | ID: 53ec372d37f54fb9817d1b13f7f44a08',
        en: 'Grade Earned: 100% | ID: 53ec372d37f54fb9817d1b13f7f44a08',
      },
      previewPages: ['/certificates/opencv-bootcamp-2026.webp'],
    },
    {
      id: 'himti-psdm-2025',
      title: {
        id: 'Piagam Penghargaan: Kadiv PSDM DPC Margonda HIMTI UBSI',
        en: 'Certificate of Appreciation: Head of HRD (PSDM), HIMTI UBSI Margonda',
      },
      issuer: 'Himpunan Mahasiswa Teknologi Informasi (HIMTI) UBSI',
      date: { id: 'Periode 2025', en: '2025 Term' },
      credentialNote: {
        id: 'Kepala Divisi Pengembangan Sumber Daya Manusia',
        en: 'Head of Human Resource Development Division',
      },
      previewPages: ['/certificates/himti-psdm-2025.webp'],
    },
    {
      id: 'haki-trash-point-2025',
      title: {
        id: 'Surat Pencatatan Ciptaan (HaKI): Aplikasi Web "Trash Point"',
        en: 'Indonesian Copyright Registration (HaKI): "Trash Point" Web Application',
      },
      issuer: 'Kementerian Hukum Republik Indonesia (DJKI)',
      date: { id: '6 Agustus 2025', en: '6 August 2025' },
      credentialNote: {
        id: 'Permohonan EC002025106317 | Pencatatan 000946578',
        en: 'Application EC002025106317 | Reg. No. 000946578',
      },
      previewPages: [
        '/certificates/haki-trash-point-2025-p1.webp',
        '/certificates/haki-trash-point-2025-p2.webp',
      ],
    },
    {
      id: 'it-bootcamp-ubsi-2025',
      title: {
        id: 'IT Bootcamp "Software Development For Industry"',
        en: 'IT Bootcamp "Software Development For Industry"',
      },
      issuer: 'Fakultas Teknik & Informatika, Universitas Bina Sarana Informatika',
      date: { id: '24–25 Juni 2025', en: '24–25 June 2025' },
      credentialNote: {
        id: '12,5 Jam (Workshop, Project, Presentasi)',
        en: '12.5 Hours (Workshop, Project, Presentation)',
      },
      previewPages: ['/certificates/it-bootcamp-ubsi-2025.webp'],
    },
    {
      id: 'it-camp-hmti-2025',
      title: {
        id: 'Sertifikat Peserta: IT CAMP HMTI UBSI',
        en: 'Participant Certificate: IT CAMP HMTI UBSI',
      },
      issuer: 'Himpunan Mahasiswa Teknologi Informasi (HMTI) UBSI',
      date: { id: '21–23 Februari 2025', en: '21–23 February 2025' },
      credentialNote: {
        id: 'Pelatihan & Penguatan Kompetensi Mahasiswa TI',
        en: 'IT Student Competency & Community Camp',
      },
      previewPages: ['/certificates/it-camp-hmti-2025.webp'],
    },
    {
      id: 'dts-cloud-ai-2024',
      title: {
        id: 'DTS Microcredential: Cloud & AI Applications for Digital Business',
        en: 'DTS Microcredential: Cloud & AI Applications for Digital Business',
      },
      issuer: 'Kementerian Komunikasi dan Digital (KOMDIGI) & Google Indonesia',
      date: { id: '10 Desember 2024', en: '10 December 2024' },
      credentialNote: {
        id: 'Nilai 79,2 (Satisfactory) | No. 1969555850-982',
        en: 'Score 79.2 (Satisfactory) | No. 1969555850-982',
      },
      previewPages: [
        '/certificates/dts-cloud-ai-2024-p1.webp',
        '/certificates/dts-cloud-ai-2024-p2.webp',
        '/certificates/dts-cloud-ai-2024-p3.webp',
        '/certificates/dts-cloud-ai-2024-p4.webp',
        '/certificates/dts-cloud-ai-2024-p5.webp',
        '/certificates/dts-cloud-ai-2024-p6.webp',
        '/certificates/dts-cloud-ai-2024-p7.webp',
        '/certificates/dts-cloud-ai-2024-p8.webp',
        '/certificates/dts-cloud-ai-2024-p9.webp',
      ],
    },
    {
      id: 'pcap-python-2024',
      title: {
        id: 'PCAP: Programming Essentials in Python',
        en: 'PCAP: Programming Essentials in Python',
      },
      issuer: 'Cisco Networking Academy & OpenEDG Python Institute',
      date: { id: '19 Juli 2024', en: '19 July 2024' },
      credentialNote: {
        id: 'Statement of Achievement (Academy UBSI)',
        en: 'Statement of Achievement (UBSI Academy)',
      },
      previewPages: ['/certificates/pcap-python-2024.webp'],
    },
    {
      id: 'seminar-entrepreneur-2023',
      title: {
        id: 'E-Certificate Seminar Wajib Entrepreneur: "Entrepreneurship For a Better Future"',
        en: 'E-Certificate Mandatory Entrepreneur Seminar: "Entrepreneurship For a Better Future"',
      },
      issuer: 'BSI Entrepreneur Center, Universitas Bina Sarana Informatika',
      date: { id: '17 November 2023', en: '17 November 2023' },
      credentialNote: {
        id: 'Peserta Seminar Kewirausahaan Digital',
        en: 'Digital Entrepreneurship Seminar Participant',
      },
      previewPages: ['/certificates/seminar-entrepreneur-2023.webp'],
    },
    {
      id: 'pkkmb-ormik-2023',
      title: {
        id: 'Sertifikat PKKMB / ORMIK UBSI TA 2023/2024',
        en: 'PKKMB / Academic Orientation Certificate, UBSI 2023/2024',
      },
      issuer: 'Universitas Bina Sarana Informatika',
      date: { id: '25 September 2023', en: '25 September 2023' },
      credentialNote: {
        id: 'No. 115/7.03/UBSI/IX/2023',
        en: 'No. 115/7.03/UBSI/IX/2023',
      },
      previewPages: ['/certificates/pkkmb-ormik-2023.webp'],
    },
  ] satisfies CertificationItem[],
  achievements: [
    {
      title: {
        id: 'Co-creator, Aplikasi Web "Trash Point" (HKI Terdaftar)',
        en: 'Co-creator, "Trash Point" Web Application (Registered Copyright)',
      },
      period: {
        id: 'Agustus 2025',
        en: 'August 2025',
      },
      detail: {
        id: 'Aplikasi Edukasi dan Pengelolaan Sampah Berbasis Web terdaftar Hak Cipta Program Komputer Indonesia EC002025106317 (No. 000946578); pemegang hak cipta: Universitas Bina Sarana Informatika.',
        en: 'Web-based waste education and management application registered under Indonesian computer program copyright EC002025106317 (No. 000946578); copyright holder: Bina Sarana Informatika University.',
      },
      certificateId: 'haki-trash-point-2025',
    },
    {
      title: {
        id: 'Peserta IT Bootcamp "Software Development For Industry"',
        en: 'Participant, IT Bootcamp "Software Development For Industry"',
      },
      period: {
        id: '24–25 Juni 2025',
        en: '24–25 June 2025',
      },
      detail: {
        id: 'Pelatihan intensif 12,5 jam praktik pengembangan perangkat lunak siap industri (FTI UBSI).',
        en: 'Intensive 12.5-hour hands-on training in industry-ready software engineering practices (FTI UBSI).',
      },
      certificateId: 'it-bootcamp-ubsi-2025',
    },
  ] satisfies AchievementItem[],
  skillGroups: [
    {
      label: {
        id: 'Pemrograman & Web',
        en: 'Programming & Web',
      },
      items: ['Python', 'PHP', 'JavaScript', 'TypeScript', 'Laravel', 'Inertia.js', 'React', 'MySQL'],
    },
    {
      label: {
        id: 'Jaringan & Infrastruktur',
        en: 'Networking & Infrastructure',
      },
      items: [
        'LAN Installation & Troubleshooting',
        'Fiber Optics (Basic)',
        'CCTV Systems',
        'Server Racks',
      ],
    },
    {
      label: {
        id: 'Perangkat & Tools',
        en: 'Tools',
      },
      items: ['Git', 'VS Code', 'Microsoft Office', 'NetBeans', 'Arduino IDE'],
    },
  ] satisfies SkillGroup[],
  socials: [
    {
      label: 'GitHub',
      handle: '@MassDann',
      href: 'https://github.com/MassDann',
    },
    {
      label: 'LinkedIn',
      handle: 'danu-rizkyarto',
      href: 'https://www.linkedin.com/in/danu-rizkyarto-0619493a8',
    },
  ] satisfies SocialChannel[],
} as const;

export function getCertificationById(id: string): CertificationItem | undefined {
  return PROFILE.certifications.find((cert) => cert.id === id);
}

export function parseLocale(rawValue: string | null | undefined): Locale {
  return rawValue === 'en' ? 'en' : 'id';
}
