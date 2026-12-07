import type { Metadata } from 'next';
import { AboutView } from '@/components/views/AboutView';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Biography, education, and frontend/UI-UX engineering disciplines of Mochamad Danu Rizkyarto (Danu).',
};

export default function AboutPage() {
  return <AboutView />;
}
