import type { Metadata } from 'next';
import { ContactView } from '@/components/views/ContactView';

export const metadata: Metadata = {
  title: 'Kontak',
  description:
    'Alamat surel utama dan kanal profesional untuk menghubungi Mochamad Danu Rizkyarto.',
};

export default function ContactPage() {
  return <ContactView />;
}
