import type { Metadata } from 'next';
import SiteGate from '@/components/SiteGate';

export const metadata: Metadata = { title: 'Ulaz', robots: { index: false, follow: false } };

export default function GatePage() {
  return <SiteGate />;
}
