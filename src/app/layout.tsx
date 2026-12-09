import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import { PROFILE } from '@/content/profile';
import { PortfolioShell } from '@/components/shell/PortfolioShell';

export const metadata: Metadata = {
  title: {
    default: `${PROFILE.displayName} | Web Developer & Infrastruktur TI`,
    template: `%s | ${PROFILE.displayName}`,
  },
  description:
    'Portofolio Mochamad Danu Rizkyarto (Danu): Pengembang Web Fullstack (Laravel & React), Infrastruktur TI & Data Center, dan mahasiswa S1 Teknologi Informasi (IPK 3.91) di Depok, Indonesia.',
  authors: [{ name: PROFILE.fullName, url: PROFILE.githubUrl }],
  creator: PROFILE.fullName,
  openGraph: {
    title: `${PROFILE.displayName} | Web Developer & Infrastruktur TI`,
    description:
      'Portofolio Mochamad Danu Rizkyarto (Danu): Laravel, React, Python, dan Infrastruktur TI.',
    type: 'website',
    locale: 'id_ID',
  },
};

export const viewport: Viewport = {
  themeColor: '#f0f2ec',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-theme="light">
      <body className="antialiased">
        <PortfolioShell>{children}</PortfolioShell>
      </body>
    </html>
  );
}
