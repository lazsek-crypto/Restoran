import type { Metadata } from 'next';
import Admin from '@/components/Admin';

export const dynamic = 'force-static';
export const metadata: Metadata = { title: 'Panel restorana', robots: { index: false, follow: false } };

export default function Page() {
  return <Admin />;
}
