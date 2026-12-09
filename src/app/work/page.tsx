import type { Metadata } from 'next';
import { WorkListView } from '@/components/views/WorkListView';

export const metadata: Metadata = {
  title: 'Karya',
  description:
    'Pilihan proyek pengembangan web (Laravel & React), aplikasi terdaftar HKI, publikasi machine learning, dan infrastruktur TI oleh Mochamad Danu Rizkyarto.',
};

export default function WorkPage() {
  return <WorkListView />;
}
