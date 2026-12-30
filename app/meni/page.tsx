import type { Metadata } from 'next';
import MenuApp from '@/components/MenuApp';
import { Footer, Header } from '@/components/Shell';
import { SITE_URL } from '@/lib/config';

export const dynamic = 'force-static';
export const metadata: Metadata = {
  title: 'Meni i dostava',
  description: 'Cijeli meni Atrium Gastro Bara: doručak, pizza, burgeri, biftek, paste i piće. Naruči dostavu ili preuzimanje direktno, po cijenama iz lokala.',
  alternates: { canonical: `${SITE_URL}/meni` },
};

export default function MenuPage() {
  return (
    <>
      <Header />
      <main><MenuApp /></main>
      <Footer />
    </>
  );
}
