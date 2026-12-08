import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import { PROFILE } from '@/content/profile';
import { PortfolioShell } from '@/components/shell/PortfolioShell';

export const metadata: Metadata = {
  title: {
    default: `${PROFILE.nickname} / ${PROFILE.fullName}`,
    template: `${PROFILE.nickname} | %s`,
  },
  description:
    'Interactive portfolio of Mochamad Danu Rizkyarto (Danu) — Web Developer (Laravel & React), IT Infrastructure & Data Center specialist, and IT undergraduate (GPA 3.91) based in Depok, Indonesia.',
  authors: [{ name: PROFILE.fullName, url: PROFILE.githubUrl }],
  creator: PROFILE.fullName,
  openGraph: {
    title: `${PROFILE.nickname} / ${PROFILE.fullName}`,
    description:
      'Interactive 3D portfolio of Mochamad Danu Rizkyarto (Danu) — Laravel, React, Python, and IT Infrastructure.',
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
