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
    'Interactive 3D portfolio of Mochamad Danu Rizkyarto (Danu) — UI/UX designer, visual designer, and frontend web developer based in Depok, Indonesia.',
  authors: [{ name: PROFILE.fullName, url: PROFILE.githubUrl }],
  creator: PROFILE.fullName,
  openGraph: {
    title: `${PROFILE.nickname} / ${PROFILE.fullName}`,
    description:
      'Interactive 3D & graphic portfolio of Mochamad Danu Rizkyarto (Danu).',
    type: 'website',
    locale: 'id_ID',
  },
};

export const viewport: Viewport = {
  themeColor: '#f3f2f9',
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
