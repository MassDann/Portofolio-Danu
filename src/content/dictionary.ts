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
    switchLocaleLabel: string;
    switchToDarkLabel: string;
    switchToLightLabel: string;
    footerCredit: string;
  };
  home: {
    prefixFull: string;
    prefixNick: string;
    subtitleLine1: string;
    subtitleLine2: string;
    ctaWork: string;
    ctaAbout: string;
  };
  work: {
    heading: string;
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
    openDriveFolderCta: string;
    viewCertificateLabel: string;
    skillsHeading: string;
    languagesHeading: string;
    printResumeCta: string;
    contactCta: string;
    badgeRingText: string;
  };
  contact: {
    heading: string;
    mailHeading: string;
    socialHeading: string;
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
      status: 'Materializing shapes ...',
    },
    nav: {
      home: 'beranda',
      work: 'karya',
      about: 'tentang',
      contact: 'kontak',
      menu: 'Buka menu navigasi',
      close: 'Tutup menu navigasi',
      switchLocaleLabel: 'Ganti bahasa ke Bahasa Inggris',
      switchToDarkLabel: 'Aktifkan mode gelap',
      switchToLightLabel: 'Aktifkan mode terang',
      footerCredit: 'Dirancang dan dikodekan oleh Danu',
    },
    home: {
      prefixFull: 'HAI, SAYA ',
      prefixNick: 'BIASA DIPANGGIL ',
      subtitleLine1: 'Pengembang Web (Laravel & React), Infrastruktur TI',
      subtitleLine2: '& mahasiswa Teknologi Informasi (IPK 3.91)',
      ctaWork: 'lihat karya saya',
      ctaAbout: 'lebih lanjut tentang saya',
    },
    work: {
      heading: 'KARYA',
      emptyState: 'Daftar karya sedang diperbarui.',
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
        'Berpengalaman mengembangkan aplikasi web internal dengan Laravel dan React saat magang di Digital Transformation Office (DTO) Kementerian Perindustrian, serta memiliki pengalaman lapangan di infrastruktur TI, jaringan LAN, dukungan fiber optik, sistem CCTV, dan data center. Tersertifikasi Python (PCAP) dan OpenCV (100%).',
      experienceHeading: 'PENGALAMAN PROFESIONAL',
      educationHeading: 'PENDIDIKAN',
      leadershipHeading: 'ORGANISASI & RELAWAN',
      publicationsHeading: 'PUBLIKASI ILMIAH',
      achievementsHeading: 'PENCAPAIAN & HKI',
      certificationsHeading: 'SERTIFIKASI & DOKUMEN',
      openDriveFolderCta: 'buka folder drive',
      viewCertificateLabel: 'lihat',
      skillsHeading: 'KEAHLIAN TEKNIS',
      languagesHeading: 'BAHASA',
      printResumeCta: 'cetak / simpan cv',
      contactCta: 'hubungi saya',
      badgeRingText: '• laravel & react • it infra • python • depok ',
    },
    contact: {
      heading: 'KONTAK',
      mailHeading: 'MAIL',
      socialHeading: 'KANAL & SOSIAL',
      copyEmailCta: 'salin',
      copiedFeedback: 'surel disalin',
      copyFailedFeedback: 'klik tautan surel langsung',
      locationNote: 'Depok, Jawa Barat, Indonesia — +62 895-3327-93777',
    },
    notFound: {
      heading: 'HALAMAN TIDAK DITEMUKAN',
      description: 'Rute yang Anda tuju tidak tersedia atau telah dipindahkan.',
      backHome: 'kembali ke beranda',
    },
  },
  en: {
    preloader: {
      status: 'Materializing shapes ...',
    },
    nav: {
      home: 'home',
      work: 'work',
      about: 'about',
      contact: 'contact',
      menu: 'Open navigation menu',
      close: 'Close navigation menu',
      switchLocaleLabel: 'Switch language to Bahasa Indonesia',
      switchToDarkLabel: 'Switch to dark theme',
      switchToLightLabel: 'Switch to light theme',
      footerCredit: 'Designed and coded by Danu',
    },
    home: {
      prefixFull: "HEY, I'M ",
      prefixNick: 'BUT YOU CAN CALL ME ',
      subtitleLine1: 'Web Developer (Laravel & React), IT Infrastructure',
      subtitleLine2: '& Information Technology undergraduate (GPA 3.91)',
      ctaWork: 'see my projects',
      ctaAbout: 'more about me',
    },
    work: {
      heading: 'WORK',
      emptyState: 'Selected works are currently being updated.',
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
        'Experienced in building internal web applications with Laravel and React as an intern at the Ministry of Industry Digital Transformation Office (DTO), backed by hands-on field work in IT infrastructure, LAN deployment, fiber-optic support, CCTV systems, and data center operations. Certified in Python (PCAP) and OpenCV (100%).',
      experienceHeading: 'PROFESSIONAL EXPERIENCE',
      educationHeading: 'EDUCATION',
      leadershipHeading: 'ORGANIZATION & VOLUNTEER',
      publicationsHeading: 'PUBLICATIONS',
      achievementsHeading: 'ACHIEVEMENTS & COPYRIGHT',
      certificationsHeading: 'CERTIFICATIONS & CREDENTIALS',
      openDriveFolderCta: 'open drive folder',
      viewCertificateLabel: 'view',
      skillsHeading: 'TECHNICAL SKILLS',
      languagesHeading: 'LANGUAGES',
      printResumeCta: 'print / save resume',
      contactCta: 'get in touch',
      badgeRingText: '• laravel & react • it infra • python • depok ',
    },
    contact: {
      heading: 'CONTACT',
      mailHeading: 'MAIL',
      socialHeading: 'CHANNELS & SOCIALS',
      copyEmailCta: 'copy',
      copiedFeedback: 'email copied',
      copyFailedFeedback: 'use the direct mail link',
      locationNote: 'Depok, West Java, Indonesia — +62 895-3327-93777',
    },
    notFound: {
      heading: 'PAGE NOT FOUND',
      description: 'The route you requested does not exist or has moved.',
      backHome: 'back to home',
    },
  },
};
