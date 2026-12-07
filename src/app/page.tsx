import type { Metadata } from 'next';
import { HomeView } from '@/components/views/HomeView';

export const metadata: Metadata = {
  title: 'Mochamad Danu Rizkyarto — UI/UX Designer & Frontend Developer',
};

export default function HomePage() {
  return <HomeView />;
}
