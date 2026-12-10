import type { Locale } from './profile.ts';

export interface UiDictionary {
  preloader: {
    status: string;
  };
  nav: {
    home: string;
    work: string;
    about: string;
    contact: string;
    menu: string;
    close: string;
    menuShort: string;
    closeShort: string;
    backLabel: string;
    switchLocaleLabel: string;
    switchToDarkLabel: string;
    switchToLightLabel: string;
    footerCredit: string;
    footerClosingLabel: string;
    footerChannelsHeading: string;
  };
  home: {
    prefixFull: string;
    prefixNick: string;
    subtitle: string;
    valueLine: string;
    ctaWork: string;
    ctaAbout: string;
    ctaCv: string;
    featuredHeading: string;
    viewAllWorkCta: string;
    experienceHeading: string;
    viewFullProfileCta: string;
    skillsHeading: string;
  };
  work: {
    heading: string;
    subtitle: string;
    filterAll: string;
    filterWeb: string;
    filterResearch: string;
    filterInfra: string;
    readCaseStudyCta: string;
    emptyState: string;
    backToWork: string;
    categoryLabel: string;
    yearLabel: string;
    roleLabel: string;
    stackLabel: string;
    challengeLabel: string;
    outcomeLabel: string;
    liveLinkLabel: string;
    repoLinkLabel: string;
    nextProjectLabel: string;
  };
  about: {
    heading: string;
    introParagraph: string;
    detailParagraph: string;
    experienceHeading: string;
    educationHeading: string;
    leadershipHeading: string;
    publicationsHeading: string;
    achievementsHeading: string;
    certificationsHeading: string;
    viewCertificateLabel: string;
    previewCloseLabel: string;
    previewPrevPage: string;
    previewNextPage: string;
    previewZoomIn: string;
    previewZoomOut: string;
    previewLoading: string;
    previewError: string;
    skillsHeading: string;
    languagesHeading: string;
    printResumeCta: string;
    contactCta: string;
  };
  contact: {
    heading: string;
    availabilityBadge: string;
    leadCopy: string;
    mailHeading: string;
    socialHeading: string;
    locationHeading: string;
    timezoneLabel: string;
    copyEmailCta: string;
    copiedFeedback: string;
    copyFailedFeedback: string;
    locationNote: string;
  };
  notFound: {
    heading: string;
    description: string;
    backHome: string;
  };
}

export const DICTIONARY: Record<Locale, UiDictionary> = {
  id: {
    preloader: {
      status: 'Memuat portofolio...',
    },
    nav: {
      home: 'beranda',
      work: 'karya',
      about: 'tentang',
      contact: 'kontak',
      menu: 'Buka menu navigasi',
      close: 'Tutup menu navigasi',
      menuShort: 'menu',
      closeShort: 'tutup',
      backLabel: 'kembali',
      switchLocaleLabel: 'Ganti bahasa ke Bahasa Inggris',
      switchToDarkLabel: 'Aktifkan mode gelap',
      switchToLightLabel: 'Aktifkan mode terang',
      footerCredit: 'Dibuat oleh Danu',
      footerClosingLabel: 'TERBUKA UNTUK KOLABORASI & PELUANG KERJA',
      footerChannelsHeading: 'KANAL',
    },
    home: {
      prefixFull: 'HAI, SAYA ',
      prefixNick: 'BIASA DIPANGGIL ',
      subtitle: 'Pengembang Web Fullstack (Laravel & React) dan Infrastruktur TI',
      valueLine: 'Pengembang SIMAIN Kemenperin RI · Pemegang HKI · IPK 3.91/4.00',
      ctaWork: 'karya terpilih',
      ctaAbout: 'profil',
      ctaCv: 'unduh cv (pdf)',
      featuredHeading: 'KARYA UNGGULAN',
      viewAllWorkCta: 'lihat semua karya',
      experienceHeading: 'PENGALAMAN',
      viewFullProfileCta: 'lihat riwayat lengkap',
      skillsHeading: 'KEAHLIAN & TEKNOLOGI',
    },
    work: {
      heading: 'KARYA',
      subtitle: 'Pengembangan web, perangkat lunak terdaftar HKI, riset ML terbitan jurnal, dan infrastruktur TI.',
      filterAll: 'semua',
      filterWeb: 'web',
      filterResearch: 'riset',
      filterInfra: 'infrastruktur',
      readCaseStudyCta: 'baca studi kasus',
      emptyState: 'Tidak ada karya pada kategori ini.',
      backToWork: 'kembali ke karya',
      categoryLabel: 'KATEGORI',
      yearLabel: 'TAHUN',
      roleLabel: 'PERAN',
      stackLabel: 'TEKNOLOGI',
      challengeLabel: 'TANTANGAN',
      outcomeLabel: 'HASIL',
      liveLinkLabel: 'buka publikasi / tautan',
      repoLinkLabel: 'lihat repositori',
      nextProjectLabel: 'proyek berikutnya',
    },
    about: {
      heading: 'TENTANG',
      introParagraph:
        'Halo, saya Mochamad Danu Rizkyarto (biasa dipanggil Danu), mahasiswa S1 Teknologi Informasi semester 7 di Universitas Bina Sarana Informatika (IPK 3.91/4.00) berbasis di Depok, Jawa Barat.',
      detailParagraph:
        'Berpengalaman mengembangkan aplikasi web internal SIMAIN (Laravel 12, Inertia.js, React TypeScript) untuk Direktorat Jenderal Industri Agro, Kementerian Perindustrian RI, serta memiliki pengalaman lapangan di infrastruktur TI, jaringan LAN, dukungan fiber optik, sistem CCTV, dan data center. Tersertifikasi Python (PCAP) dan OpenCV (100%).',
      experienceHeading: 'PENGALAMAN PROFESIONAL',
      educationHeading: 'PENDIDIKAN',
      leadershipHeading: 'ORGANISASI & RELAWAN',
      publicationsHeading: 'PUBLIKASI ILMIAH',
      achievementsHeading: 'PENCAPAIAN & HKI',
      certificationsHeading: 'SERTIFIKASI & DOKUMEN',
      viewCertificateLabel: 'pratinjau',
      previewCloseLabel: 'tutup',
      previewPrevPage: 'halaman sebelumnya',
      previewNextPage: 'halaman berikutnya',
      previewZoomIn: 'perbesar',
      previewZoomOut: 'perkecil',
      previewLoading: 'memuat pratinjau sertifikat...',
      previewError: 'pratinjau sertifikat gagal dimuat.',
      skillsHeading: 'KEAHLIAN TEKNIS',
      languagesHeading: 'BAHASA',
      printResumeCta: 'unduh cv (pdf)',
      contactCta: 'hubungi saya',
    },
    contact: {
      heading: 'KONTAK',
      availabilityBadge: 'depok, id · terbuka untuk kolaborasi',
      leadCopy:
        'Tertarik berdiskusi tentang pengembangan web, infrastruktur TI, atau peluang kerja? Hubungi saya langsung melalui surel.',
      mailHeading: 'SUREL UTAMA',
      socialHeading: 'KANAL & SOSIAL',
      locationHeading: 'DOMISILI',
      timezoneLabel: 'WIB (UTC+7)',
      copyEmailCta: 'salin surel',
      copiedFeedback: 'surel tersalin',
      copyFailedFeedback: 'klik alamat surel langsung',
      locationNote: 'Depok, Jawa Barat, Indonesia',
    },
    notFound: {
      heading: 'HALAMAN TIDAK DITEMUKAN',
      description: 'Rute yang Anda tuju tidak tersedia atau telah dipindahkan.',
      backHome: 'kembali ke beranda',
    },
  },
  en: {
    preloader: {
      status: 'Loading portfolio...',
    },
    nav: {
      home: 'home',
      work: 'work',
      about: 'about',
      contact: 'contact',
      menu: 'Open navigation menu',
      close: 'Close navigation menu',
      menuShort: 'menu',
      closeShort: 'close',
      backLabel: 'back',
      switchLocaleLabel: 'Switch language to Bahasa Indonesia',
      switchToDarkLabel: 'Switch to dark theme',
      switchToLightLabel: 'Switch to light theme',
      footerCredit: 'Built by Danu',
      footerClosingLabel: 'OPEN FOR COLLABORATION & NEW ROLES',
      footerChannelsHeading: 'CHANNELS',
    },
    home: {
      prefixFull: "HEY, I'M ",
      prefixNick: 'BUT YOU CAN CALL ME ',
      subtitle: 'Fullstack Web Developer (Laravel & React) & IT Infrastructure',
      valueLine: 'SIMAIN Kemenperin RI Developer · Registered Copyright · GPA 3.91/4.00',
      ctaWork: 'selected work',
      ctaAbout: 'about',
      ctaCv: 'download cv (pdf)',
      featuredHeading: 'FEATURED WORK',
      viewAllWorkCta: 'view all work',
      experienceHeading: 'EXPERIENCE',
      viewFullProfileCta: 'view full profile',
      skillsHeading: 'SKILLS & TECHNOLOGIES',
    },
    work: {
      heading: 'WORK',
      subtitle: 'Web engineering, registered software copyright, peer-reviewed ML research, and IT infrastructure.',
      filterAll: 'all',
      filterWeb: 'web',
      filterResearch: 'research',
      filterInfra: 'infrastructure',
      readCaseStudyCta: 'read case study',
      emptyState: 'No projects in this category yet.',
      backToWork: 'back to work',
      categoryLabel: 'CATEGORY',
      yearLabel: 'YEAR',
      roleLabel: 'ROLE',
      stackLabel: 'STACK',
      challengeLabel: 'CHALLENGE',
      outcomeLabel: 'OUTCOME',
      liveLinkLabel: 'open publication / link',
      repoLinkLabel: 'view repository',
      nextProjectLabel: 'next project',
    },
    about: {
      heading: 'ABOUT',
      introParagraph:
        "Hello, I'm Mochamad Danu Rizkyarto (Danu), a seventh-semester Information Technology undergraduate at Bina Sarana Informatika University (GPA 3.91/4.00) based in Depok, West Java, Indonesia.",
      detailParagraph:
        'Experienced in developing SIMAIN, an internal web platform (Laravel 12, Inertia.js, React TypeScript) for the Directorate General of Agro Industry at Indonesia’s Ministry of Industry, backed by hands-on field work in IT infrastructure, LAN deployment, fiber-optic support, CCTV systems, and data center operations. Certified in Python (PCAP) and OpenCV (100%).',
      experienceHeading: 'PROFESSIONAL EXPERIENCE',
      educationHeading: 'EDUCATION',
      leadershipHeading: 'ORGANIZATION & VOLUNTEER',
      publicationsHeading: 'PUBLICATIONS',
      achievementsHeading: 'ACHIEVEMENTS & COPYRIGHT',
      certificationsHeading: 'CERTIFICATIONS & CREDENTIALS',
      viewCertificateLabel: 'preview',
      previewCloseLabel: 'close',
      previewPrevPage: 'previous page',
      previewNextPage: 'next page',
      previewZoomIn: 'zoom in',
      previewZoomOut: 'zoom out',
      previewLoading: 'loading certificate preview...',
      previewError: 'failed to load certificate preview.',
      skillsHeading: 'TECHNICAL SKILLS',
      languagesHeading: 'LANGUAGES',
      printResumeCta: 'download cv (pdf)',
      contactCta: 'get in touch',
    },
    contact: {
      heading: 'CONTACT',
      availabilityBadge: 'depok, id · open for opportunities',
      leadCopy:
        'Interested in web engineering, IT infrastructure, or new opportunities? Reach out directly via email.',
      mailHeading: 'DIRECT EMAIL',
      socialHeading: 'CHANNELS & SOCIALS',
      locationHeading: 'BASED IN',
      timezoneLabel: 'WIB (UTC+7)',
      copyEmailCta: 'copy email',
      copiedFeedback: 'email copied',
      copyFailedFeedback: 'use the direct mail link',
      locationNote: 'Depok, West Java, Indonesia',
    },
    notFound: {
      heading: 'PAGE NOT FOUND',
      description: 'The route you requested does not exist or has moved.',
      backHome: 'back to home',
    },
  },
};
