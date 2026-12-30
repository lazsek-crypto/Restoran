import type { Metadata } from 'next';
import { Header } from '@/components/Shell';
import Tracking from '@/components/Tracking';

export const metadata: Metadata = { title: 'Praćenje narudžbe', robots: { index: false, follow: false }, referrer: 'strict-origin-when-cross-origin' };

export default async function TrackingPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return (
    <>
      <Header />
      <main><Tracking code={code} /></main>
    </>
  );
}
