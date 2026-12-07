import type { Metadata } from 'next';
import { WorkListView } from '@/components/views/WorkListView';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Selected UI/UX design, frontend architecture, and interactive WebGL projects by Mochamad Danu Rizkyarto.',
};

export default function WorkPage() {
  return <WorkListView />;
}
