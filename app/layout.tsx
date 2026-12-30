import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { IS_DEMO, SITE_URL } from '@/lib/config';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-jakarta', display: 'swap' });
const instrument = Instrument_Serif({
  subsets: ['latin', 'latin-ext'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument', display: 'swap',
});
const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-jetbrains', display: 'swap', preload: false });

const title = 'Atrium Gastro Bar | Restoran i dostava, Blok 9, Podgorica';
const description = 'Doručak, biftek i roštilj, burgeri, pizza i kokteli u Bloku 9. Naruči direktno, po cijenama iz lokala. Svakog dana 07:00–00:00, 067 129 020.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: '%s | Atrium Gastro Bar' },
  description,
  // Demo ne prima narudžbe, pa ne ide u Google. Otvara se sam kad naručivanje proradi.
  robots: { index: !IS_DEMO, follow: !IS_DEMO },
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Atrium Gastro Bar',
    locale: 'sr_ME',
    title: 'Atrium Gastro Bar, Podgorica',
    description,
    images: [{ url: `${SITE_URL}/og.jpg`, width: 1200, height: 630, alt: 'Atrium Gastro Bar, Blok 9, Podgorica' }],
  },
  twitter: { card: 'summary_large_image', images: [`${SITE_URL}/og.jpg`] },
};

export const viewport: Viewport = { themeColor: '#0e0c0a', colorScheme: 'dark' };

// Runs before the first paint, so a returning English visitor never sees a flash.
const pickLanguage = `try{if(localStorage.getItem('atrium-lang')==='en'){var d=document.documentElement;d.dataset.lang='en';d.lang='en'}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr-ME" suppressHydrationWarning className={`${jakarta.variable} ${instrument.variable} ${mono.variable}`}>
      <body className="grain bg-ink font-sans text-cream antialiased">
        <script dangerouslySetInnerHTML={{ __html: pickLanguage }} />
        {children}
      </body>
    </html>
  );
}
