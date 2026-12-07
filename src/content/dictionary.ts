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
    educationHeading: string;
    disciplinesHeading: string;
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
      subtitleLine1: 'Saya seorang desainer grafis, desainer UI/UX',
      subtitleLine2: '& pengembang frontend web',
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
      liveLinkLabel: 'kunjungi situs',
      repoLinkLabel: 'lihat repositori',
      nextProjectLabel: 'proyek berikutnya',
    },
    about: {
      heading: 'TENTANG',
      introParagraph:
        'Halo, nama saya Mochamad Danu Rizkyarto dan saya biasa dipanggil Danu. Saya seorang desainer UI/UX dan pengembang frontend web yang berbasis di Depok, Jawa Barat.',
      detailParagraph:
        'Saya menyukai proses menerjemahkan masalah produk menjadi antarmuka yang jernih, interaktif, dan terstruktur, serta selalu antusias mengeksplorasi teknologi web modern dan creative coding.',
      educationHeading: 'PENDIDIKAN',
      disciplinesHeading: 'KEAHLIAN',
      printResumeCta: 'resume',
      contactCta: 'hubungi saya',
      badgeRingText: '• creative coding • ui/ux • frontend • depok ',
    },
    contact: {
      heading: 'KONTAK',
      mailHeading: 'MAIL',
      socialHeading: 'SOSIAL MEDIA',
      copyEmailCta: 'salin',
      copiedFeedback: 'surel disalin',
      copyFailedFeedback: 'klik tautan surel langsung',
      locationNote: 'Depok, Jawa Barat — Indonesia',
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
      subtitleLine1: "I'm a graphic designer, UI/UX designer",
      subtitleLine2: '& front-end web developer',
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
      liveLinkLabel: 'visit live site',
      repoLinkLabel: 'view repository',
      nextProjectLabel: 'next project',
    },
    about: {
      heading: 'ABOUT',
      introParagraph:
        "Hey, my name is Mochamad Danu Rizkyarto and I go by Danu. I'm a UI/UX designer & front-end web developer based in Depok, West Java, Indonesia.",
      detailParagraph:
        "I enjoy turning complex product problems into calm, interactive, and structured digital interfaces, and I'm always curious to explore new web technologies and creative coding.",
      educationHeading: 'EDUCATION',
      disciplinesHeading: 'DISCIPLINES',
      printResumeCta: 'resume',
      contactCta: 'get in touch',
      badgeRingText: '• creative coding • ui/ux • frontend • depok ',
    },
    contact: {
      heading: 'CONTACT',
      mailHeading: 'MAIL',
      socialHeading: 'SOCIAL MEDIAS',
      copyEmailCta: 'copy',
      copiedFeedback: 'email copied',
      copyFailedFeedback: 'use the direct mail link',
      locationNote: 'Depok, West Java — Indonesia',
    },
    notFound: {
      heading: 'PAGE NOT FOUND',
      description: 'The route you requested does not exist or has moved.',
      backHome: 'back to home',
    },
  },
};
