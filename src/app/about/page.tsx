import type { Metadata } from 'next';
import { AboutView } from '@/components/views/AboutView';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Curriculum vitae, professional experience, education, publication, certifications, and technical skills of Mochamad Danu Rizkyarto (Danu).',
};

export default function AboutPage() {
  return <AboutView />;
}
