import type { Metadata } from 'next';
import { toString as qrSvg } from 'qrcode';
import { Laptop, Phone } from '@/components/offer/Devices';
import Nanostar from '@/components/offer/Nanostar';
import OfferBar from '@/components/offer/OfferBar';
import Savings from '@/components/Savings';
import Wordmark from '@/components/Wordmark';
import { SITE_URL } from '@/lib/config';
import { MENU } from '@/lib/menu';
import dHome from '@/public/images/ponuda/d-home.jpg';
import dMeni from '@/public/images/ponuda/d-meni.jpg';
import dAdmin from '@/public/images/ponuda/d-admin.jpg';
import pHome from '@/public/images/ponuda/p-home.jpg';
import pMeni from '@/public/images/ponuda/p-meni.jpg';
import pKorpa from '@/public/images/ponuda/p-korpa.jpg';
import pPrac from '@/public/images/ponuda/p-prac.jpg';
import pVozac from '@/public/images/ponuda/p-vozac.jpg';
import hero from '@/public/images/ponuda/hero.jpg';
import '@/components/offer/offer.css';
import './ponuda.css';

const title = 'Ponuda za Atrium Gastro Bar | Nanostar';
const description = 'Sajt, digitalni meni i sopstvena dostava za Atrium Gastro Bar, Podgorica.';
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, url: `${SITE_URL}/ponuda`, locale: 'sr_ME', images: [`${SITE_URL}/og.jpg`] },
};

const DOMAIN = 'atriumgastrobar.me';
const DEMO = new URL(SITE_URL).host;

function Sheet({ light, n, children }: { light?: boolean; n: number; children: React.ReactNode }) {
  return (
    <section className={`sheet ${light ? 'sheet-light' : ''}`}>
      {children}
      <footer className="muted mt-10 flex items-center justify-between border-t line pt-3 text-[13px] a4:mt-auto">
        <span>Nanostar.me za Atrium Gastro Bar</span><span>{n} / 7</span>
      </footer>
    </section>
  );
}

const H2 = ({ children }: { children: React.ReactNode }) => <h2 className="max-w-[17ch] font-display text-[2.6rem] leading-[1.04] a4:text-[3.5rem]">{children}</h2>;
const Lead = ({ children }: { children: React.ReactNode }) => <p className="muted mt-4 max-w-[58ch] text-[17px] leading-relaxed">{children}</p>;
const Source = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} className="underline underline-offset-2">{children}</a>;

export default async function OfferPage() {
  const qr = await qrSvg(`https://${DEMO}`, { type: 'svg', margin: 0, color: { dark: '#0e0c0a', light: '#0000' } });

  return (
    <div className="offer">
      <OfferBar back="/" pdf={`/atrium-ponuda.pdf`} labels={{ back: 'Demo sajt', print: 'Štampaj', pdf: 'Preuzmi PDF' }} />
      <main>

        <section className="sheet">
          <div className="flex items-start justify-between gap-6">
            <Nanostar className="inline-flex items-center gap-2.5 text-[17px] font-semibold" accent="#c8a26a" />
            <span className="muted text-right text-sm leading-snug">Ponuda<br />Podgorica, decembar 2026.</span>
          </div>
          <Wordmark className="mt-16 w-40 a4:mt-[17mm]" />
          <h1 className="mt-7 font-display text-[3.4rem] leading-[.98] a4:text-[5.6rem]">Gosti su Vaši.<br /><em className="gold">Neka budu i narudžbe.</em></h1>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-sand">Sajt, digitalni meni i sopstvena dostava za Atrium. Nije skica: već radi i možete ga isprobati na svom telefonu.</p>
          <div className="relative mt-12 -mr-24 a4:mt-auto a4:-mr-[42mm] a4:-mb-[2mm]">
            <Laptop src={dHome} alt="Početna strana sajta Atrium na laptopu" address={DOMAIN} className="ml-[15%]" />
            <Phone src={pHome} alt="Početna strana sajta Atrium na telefonu" className="absolute -bottom-3 left-0 w-[23%]" />
          </div>
        </section>

        <Sheet light n={2}>
          <H2>Cijeli Atrium u džepu Vašeg gosta</H2>
          <Lead>Gost skenira QR kod na stolu ili otvori sajt od kuće. Ne instalira aplikaciju i ne pravi nalog.</Lead>
          <div className="mt-10 grid grid-cols-2 gap-4 a4:mt-[10mm] a4:grid-cols-3 a4:gap-[9mm]">
            <Phone src={pMeni} alt="Glavna jela u digitalnom meniju" className="a4:mt-[9mm]" />
            <Phone src={pHome} alt="Početna strana na telefonu" />
            <Phone src={pKorpa} alt="Korpa i podaci za dostavu" className="col-span-2 mx-auto w-1/2 a4:col-span-1 a4:mt-[9mm] a4:w-full" />
          </div>
          <div className="mt-10 grid gap-x-10 gap-y-6 a4:mt-[11mm] a4:grid-cols-[auto_1fr]">
            <p className="font-display text-7xl leading-none">{MENU.length}<span className="muted mt-2 block font-sans text-[15px] leading-snug">jela i pića iz Vašeg<br />menija već je uneseno</span></p>
            <ul className="grid gap-x-8 gap-y-3 text-[15px] leading-snug a4:grid-cols-2">
              {['Pretraga i filteri za vege i preporuke šefa', 'Crnogorski i engleski, jednim dodirom', 'Doručak se sam zatvara u 13 časova', 'Rasprodato jelo sklanjate jednim klikom', 'Rezervacija stola i privatne sale', 'Poziv, WhatsApp i Viber na dodir'].map((x) => <li key={x} className="border-t line pt-3">{x}</li>)}
            </ul>
          </div>
        </Sheet>

        <Sheet n={3}>
          <H2>Od korpe do vrata, bez posrednika</H2>
          <Lead>Kuhinja, vozač i gost gledaju istu narudžbu. Niko ne mora da zove da pita gdje je hrana.</Lead>
          <Laptop src={dAdmin} alt="Panel restorana sa narudžbama po fazama" address={`${DOMAIN}/admin`} className="mt-10 a4:mx-[4mm] a4:mt-[9mm]" />
          <div className="mt-10 grid gap-8 a4:mt-[9mm] a4:grid-cols-[1fr_38mm_38mm] a4:gap-[7mm]">
            <ol className="grid content-start gap-4">
              {[
                ['Gost naruči', 'Na panelu se oglasi zvono, narudžba je u koloni Nove.'],
                ['Kuhinja prihvati', 'Dodijelite vozača. Gost odmah vidi da se jelo sprema.'],
                ['Vozač krene', 'Adresa, navigacija i iznos za naplatu su na njegovom telefonu.'],
                ['Gost prati dolazak', 'Mapa i vrijeme dolaska, sve do vrata.'],
              ].map(([h, p], i) => (
                <li key={h} className="grid grid-cols-[2.2rem_1fr]"><span className="gold font-display text-3xl leading-none">{i + 1}</span><div><h3 className="font-semibold">{h}</h3><p className="muted mt-0.5 text-[15px] leading-snug">{p}</p></div></li>
              ))}
            </ol>
            <div className="grid grid-cols-2 gap-5 a4:contents">
              <Phone src={pVozac} alt="Ekran vozača sa adresom i naplatom" />
              <Phone src={pPrac} alt="Gost prati narudžbu na mapi" />
            </div>
          </div>
        </Sheet>

        <Sheet light n={4}>
          <H2>Koliko Vas košta tuđa aplikacija</H2>
          <Lead>Glovo na svojoj stranici za Crnu Goru navodi naknadu od 30% kada oni dostavljaju i 15% kada gost sam preuzima. Na Vašem sajtu provizije nema.</Lead>
          <div className="mt-10 a4:mt-[10mm]"><Savings /></div>
          <div className="mt-8 grid gap-6 text-[15px] leading-relaxed a4:grid-cols-2 a4:gap-10">
            <p><strong>Šta sa svojim vozačem?</strong> Iz ove razlike se prvo plaća on. Sve preko toga ostaje Vama, a kod ličnog preuzimanja nema ni tog troška.</p>
            <p><strong>Ne morate gasiti aplikaciju.</strong> Ona dovodi nove goste, a stalni gosti, koji Vas već znaju, mogu da naruče direktno.</p>
          </div>
          <p className="muted mt-6 text-[13px] leading-relaxed">Primjer, ne prognoza: 10 narudžbi dnevno od po 20 € je naša pretpostavka, unesite svoje brojeve na {DEMO}/ponuda. Bez PDV-a i troška goriva. Glovo navodi da se naknade razlikuju po gradu, a Vaš ugovor može imati drugu stopu. Izvor: <Source href="https://sell.glovoapp.com/me/sr/services/pricing/">sell.glovoapp.com</Source>, 30. 12. 2026.</p>
        </Sheet>

        <Sheet n={5}>
          <H2>Dok se stari sajt učita, Vaš gost je već naručio</H2>
          <Lead>Google mjeri koliko se brzo stranica otvori na telefonu i to koristi pri rangiranju. Zato sajt nije na WordPressu, već na Next.js tehnologiji.</Lead>
          <div className="mt-10 grid gap-8 a4:mt-[8mm] a4:grid-cols-2 a4:gap-[10mm]">
            {[
              { v: 94, h: 'Atrium, početna na telefonu', p: 'Google Lighthouse, srednji od tri mjerenja demo sajta, 30. 12. 2026.', on: true },
              { v: 41, h: 'Tipičan WordPress sajt', p: 'Medijana za telefon, isti alat, Web Almanac 2025.', on: false },
            ].map((s) => (
              <div key={s.v} className="border-t line pt-5">
                <p className={`font-display text-[7.500rem] leading-[.85] ${s.on ? 'gold' : 'muted'}`}>{s.v}<span className="muted ml-2 text-3xl">/ 100</span></p>
                <div className="mt-5 h-2 rounded-full bg-cream/12"><div className={`h-full rounded-full ${s.on ? 'bg-brass' : 'bg-sand'}`} style={{ width: `${s.v}%` }} /></div>
                <h3 className="mt-4 font-semibold">{s.h}</h3><p className="muted mt-1 text-sm leading-snug">{s.p}</p>
              </div>
            ))}
          </div>
          <table className="mt-10 w-full border-collapse text-left text-[15px] leading-snug a4:mt-[8mm]">
            <thead><tr className="muted text-sm"><th className="w-[26%] pb-3 font-normal"><span className="sr-only">Tema</span></th><th className="pr-5 pb-3 font-normal">Stari WordPress sajt</th><th className="gold pb-3 font-semibold">Vaš sajt</th></tr></thead>
            <tbody>
              {[
                ['Otvaranje', 'Stranica se često sklapa pri svakoj posjeti', 'Stranica je unaprijed spremna i stiže gotova'],
                ['Meni', 'Često slika ili PDF, teško se čita na telefonu', `${MENU.length} stavki kao tekst koji Google može da pročita`],
                ['Održavanje', 'Teme i dodaci traže stalna ažuriranja', 'Nema dodataka koji zastare i otvore vrata napadu'],
                ['Google podaci', 'Zavise od dodatka i podešavanja', 'Adresa, radno vrijeme i kuhinja upisani u kod'],
              ].map(([a, b, c]) => <tr key={a} className="border-t line align-top"><th className="py-3 pr-4 font-semibold">{a}</th><td className="muted py-3 pr-5">{b}</td><td className="py-3">{c}</td></tr>)}
            </tbody>
          </table>
          <p className="mt-8 text-[17px] leading-relaxed a4:mt-[7mm]">Brzina je prednost, ne garancija. Prvo mjesto na Googleu niko pošten ne obećava, jer odlučuju i sadržaj, recenzije i konkurencija. Mi Vam dajemo osnovu koju spor sajt nema.</p>
          <p className="muted mt-4 mb-4 text-[13px] leading-relaxed">Izvori: <Source href="https://almanac.httparchive.org/en/2025/cms">Web Almanac 2025</Source>, <Source href="https://developers.google.com/search/docs/appearance/core-web-vitals">Google Search Central</Source>. Demo je namjerno sakriven od Googlea. Za pretragu ga otvaramo kada potvrdite meni i fotografije.</p>
        </Sheet>

        <Sheet light n={6}>
          <H2>Sve je uključeno. Vi samo kuvate.</H2>
          <div className="mt-9 rounded-2xl bg-ink p-7 text-cream a4:mt-[9mm] a4:p-9">
            <p className="text-sand">Vaša adresa na internetu</p>
            <p className="mt-1 font-display text-[2.3rem] leading-tight break-words text-brass a4:text-[4.2rem]">{DOMAIN}</p>
            <p className="mt-3 max-w-[52ch] text-[17px] leading-relaxed">Domen i hosting su <strong>besplatni prvu godinu</strong>. Uz njih ide i adresa kontakt@{DOMAIN}.</p>
          </div>
          <div className="mt-9 grid gap-9 a4:mt-[9mm] a4:grid-cols-[1fr_78mm] a4:gap-[9mm]">
            <ul className="grid content-start text-[15px]">
              {['Sajt na crnogorskom i engleskom', 'Digitalni meni sa QR kodom za svaki sto', 'Naručivanje za dostavu i preuzimanje', 'Panel za narudžbe i rezervacije', 'Ekran za vozača i praćenje na mapi', 'Upis za privatnu salu i proslave', 'Priprema za Google na Vašem domenu'].map((x) => <li key={x} className="border-t line py-3 a4:py-[4.2mm]">{x}</li>)}
            </ul>
            <div>
              <Laptop src={dMeni} alt="Digitalni meni na laptopu" address={`${DOMAIN}/meni`} />
              <h3 className="mt-7 font-display text-3xl leading-tight">Fotografije su za sada demo</h3>
              <p className="muted mt-2 text-[15px] leading-relaxed">Koristili smo slike sa Vašeg Instagrama i Googlea, dotjerane za ekran, a gdje ih nema besplatne ilustracije. Prije objave ubacujemo Vaše originalne fotografije, jelo po jelo.</p>
            </div>
          </div>
        </Sheet>

        <section className="sheet">
          <div className="absolute inset-x-0 top-0 h-[34rem] a4:h-[150mm]" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hero.src} alt="" width={hero.width} height={hero.height} className="size-full object-cover object-[50%_62%]" />
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/25 to-ink/50" />
          </div>
          <div className="relative flex flex-1 flex-col">
            <Nanostar className="inline-flex items-center gap-2.5 text-[17px] font-semibold" accent="#c8a26a" />
            <h2 className="mt-72 max-w-[13ch] font-display text-[3.2rem] leading-none a4:mt-[82mm] a4:text-[5rem]">Naručite sami, pa odlučite.</h2>
            <ol className="mt-10 grid gap-6 a4:mt-[12mm] a4:grid-cols-3 a4:gap-8">
              {[
                ['Isprobajte demo', 'Dodajte burger u korpu i ispratite ga do vrata.'],
                ['Pošaljite fotografije', 'Uz njih potvrdite meni i cijene. Ostalo radimo mi.'],
                ['Otvaramo sajt', `Na adresi ${DOMAIN}, spreman za prve goste.`],
              ].map(([h, p], i) => <li key={h} className="border-t line pt-4"><span className="gold font-display text-3xl">{i + 1}</span><h3 className="mt-1 text-lg font-semibold">{h}</h3><p className="muted mt-1 text-[15px] leading-snug">{p}</p></li>)}
            </ol>
            <div className="mt-12 grid gap-8 rounded-2xl bg-cream p-7 text-ink a4:mt-auto a4:grid-cols-[1fr_auto] a4:items-center a4:p-9">
              <div>
                <p className="text-[#5d5548]">Pozovite ili pišite</p>
                <p className="mt-2 font-display text-4xl leading-tight a4:text-5xl"><a href="tel:+38268122010">+382 68 122 010</a></p>
                <p className="mt-2 text-lg"><a href="mailto:kontakt@nanostar.me">kontakt@nanostar.me</a></p>
                <p className="text-lg"><a href="https://nanostar.me">nanostar.me</a></p>
              </div>
              <a href={`https://${DEMO}`} className="flex items-center gap-5 a4:flex-col a4:gap-3">
                <span role="img" aria-label="QR kod za demo sajt" className="block size-32 shrink-0" dangerouslySetInnerHTML={{ __html: qr }} />
                <span className="text-sm font-semibold">{DEMO}</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
