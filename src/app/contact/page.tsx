import type { Metadata } from 'next';
import { ContactView } from '@/components/views/ContactView';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Direct email and professional channels to connect with Mochamad Danu Rizkyarto.',
};

export default function ContactPage() {
  return <ContactView />;
}
