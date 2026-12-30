import type { Metadata } from 'next';
import Driver from '@/components/Driver';

export const dynamic = 'force-static';
export const metadata: Metadata = { title: 'Ekran za vozača', robots: { index: false, follow: false } };

export default function Page() {
  return <Driver />;
}
