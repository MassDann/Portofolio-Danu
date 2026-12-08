import type { Metadata } from 'next';
import { WorkListView } from '@/components/views/WorkListView';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Selected web development (Laravel & React), copyright-registered software, machine learning publication, and IT infrastructure projects by Mochamad Danu Rizkyarto.',
};

export default function WorkPage() {
  return <WorkListView />;
}
