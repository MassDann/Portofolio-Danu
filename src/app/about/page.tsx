import type { Metadata } from 'next';
import { AboutView } from '@/components/views/AboutView';

export const metadata: Metadata = {
  title: 'Tentang',
  description:
    'Profil, pengalaman profesional, pendidikan, publikasi ilmiah, sertifikasi, dan keahlian teknis Mochamad Danu Rizkyarto (Danu).',
};

export default function AboutPage() {
  return <AboutView />;
}
