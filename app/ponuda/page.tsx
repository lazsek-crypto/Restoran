import type { Metadata } from 'next';
import { toString as qrSvg } from 'qrcode';
import { Laptop, Phone } from '@/components/offer/Devices';
import Nanostar from '@/components/offer/Nanostar';
import OfferBar from '@/components/offer/OfferBar';
import Savings from '@/components/Savings';
import Wordmark from '@/components/Wordmark';
import { SITE_URL } from '@/lib/config';
import { MessageCircle, Phone as PhoneIcon } from 'lucide-react';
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
const description = 'Više gostiju sa Googlea i narudžbe bez provizije za Atrium Gastro Bar, Podgorica.';
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, url: `${SITE_URL}/ponuda`, locale: 'sr_ME', images: [`${SITE_URL}/og.jpg`] },
};

const DOMAIN = 'atriumgastrobar.me';

const SHEETS = 10;
const TEL = 'tel:+38268122010';
const WHATSAPP = `https://wa.me/38268122010?text=${encodeURIComponent('Zdravo, pogledao sam ponudu za Atrium i zanima me sajt.')}`;

// Google Ads, average searches per month made in Montenegro, December 2025 to November 2026 (read 30 Dec 2026).
const SEARCHES: [string, number][] = [
  ['restoran podgorica', 3600], ['restaurants podgorica', 880], ['dostava hrane podgorica', 260], ['pizza podgorica', 260], ['best restaurants podgorica', 210], ['burger podgorica', 110],
];
// "restaurants podgorica", January to November 2026.
const SEASON: [string, number][] = [
  ['jan', 590], ['feb', 480], ['mar', 590], ['apr', 880], ['maj', 1000], ['jun', 880], ['jul', 1300], ['avg', 1600], ['sep', 1300], ['okt', 880], ['nov', 590],
];
const count = (n: number) => n.toString().replace(/\B(?=(\d{3})+$)/g, '.');

function Sheet({ light, n, children }: { light?: boolean; n: number; children: React.ReactNode }) {
  return (
    <section className={`sheet ${light ? 'sheet-light' : ''}`}>
      {children}
      <footer className="muted mt-10 flex items-center justify-between border-t line pt-3 text-[13px] a4:mt-auto">
        <span>Nanostar.me za Atrium Gastro Bar</span><span>{n} / {SHEETS}</span>
      </footer>
    </section>
  );
}

const H2 = ({ children }: { children: React.ReactNode }) => <h2 className="max-w-[17ch] font-display text-[2.6rem] leading-[1.04] a4:text-[3.5rem]">{children}</h2>;
const Lead = ({ children }: { children: React.ReactNode }) => <p className="muted mt-4 max-w-[58ch] text-[17px] leading-relaxed">{children}</p>;
const Source = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} className="underline underline-offset-2">{children}</a>;

export default async function OfferPage() {
  const qr = await qrSvg(SITE_URL, { type: 'svg', margin: 0, color: { dark: '#0e0c0a', light: '#0000' } });

  return (
    <div className="offer">
      <OfferBar back="/" pdf={`/atrium-ponuda.pdf`} labels={{ back: 'Demo sajt', print: 'Štampaj', pdf: 'Preuzmi PDF' }} />
      <main>

        <section className="sheet">
          <div className="flex items-start justify-between gap-6">
            <Nanostar className="inline-flex items-center gap-2.5 text-[17px] font-semibold" accent="#c8a26a" />
            <span className="muted text-right text-sm leading-snug">Ponuda<br />Podgorica, decembar 2026.</span>
          </div>
          <Wordmark className="mt-10 w-40 a4:mt-[11mm]" />
          <h1 className="mt-7 font-display text-[3.1rem] leading-[.98] a4:text-[5rem]">Više gostiju sa Googlea. <em className="gold">Narudžbe bez provizije.</em></h1>
          <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-sand">Sajt za Atrium koji gosta nađe dok traži gdje da jede, pokaže mu jela kako zaslužuju i primi narudžbu ili rezervaciju direktno kod Vas. Već je napravljen i možete ga isprobati na svom telefonu.</p>
          <dl className="mt-8 grid grid-cols-3 gap-3 a4:gap-6">
            {[
              ['0 %', 'provizije na direktne narudžbe'],
              ['CG + EN', `${MENU.length} stavki menija, spremno i za turiste`],
              ['48 h', 'do objave, od Vaše potvrde'],
            ].map(([v, l]) => <div key={v} className="flex flex-col-reverse justify-end border-t line pt-3"><dt className="muted mt-1 text-[13px] leading-snug a4:text-sm">{l}</dt><dd className="gold font-display text-[1.7rem] leading-none whitespace-nowrap a4:text-4xl">{v}</dd></div>)}
          </dl>
          <div className="relative mt-12 -mr-24 a4:mt-auto a4:-mr-[42mm] a4:-mb-[2mm]">
            <Laptop src={dHome} alt="Početna strana sajta Atrium na laptopu" address={DOMAIN} className="ml-[15%]" />
            <Phone src={pHome} alt="Početna strana sajta Atrium na telefonu" className="absolute -bottom-3 left-0 w-[23%]" />
          </div>
        </section>

        <Sheet light n={2}>
          <H2>Oko 4.500 puta mjesečno neko traži restoran u Podgorici</H2>
          <Lead>To nijesu ljudi koji listaju slike. Gladni su, u gradu su i biraju gdje će večeras. SEO je posao koji Atrium stavlja pred njih baš u tom trenutku, bez plaćanja svakog klika.</Lead>
          <div className="mt-9 grid gap-3 a4:mt-[9mm]">
            <h3 className="font-semibold">Šta se kuca u Google, prosječno mjesečno</h3>
            {SEARCHES.map(([q, n]) => (
              <div key={q} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 text-[15px] a4:grid-cols-[15rem_1fr_3.5rem]">
                <span>{q}</span>
                <span className="order-3 col-span-2 h-3 a4:order-none a4:col-span-1 a4:h-6"><span className="block h-full rounded-r-md bg-[#80592a]" style={{ width: `${(n / 3600) * 100}%` }} /></span>
                <span className="text-right font-semibold tabular-nums">{count(n)}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-8 a4:mt-[10mm] a4:grid-cols-[1fr_78mm] a4:gap-[10mm]">
            <div>
              <h3 className="font-display text-3xl leading-tight">Turisti traže na engleskom</h3>
              <p className="muted mt-2 text-[15px] leading-relaxed">„Restaurants podgorica“ u avgustu skoči na 1.600 pretraga. Gost koji ne zna grad bira po onome što vidi na telefonu: slike, meni koji razumije, ocjena i put do Vas.</p>
            </div>
            <div role="img" aria-label="Pretrage restaurants podgorica po mjesecima 2026, od 480 u februaru do 1.600 u avgustu" className="flex h-36 items-end gap-1.5">
              {SEASON.map(([m, n]) => (
                <span key={m} className="flex flex-1 flex-col items-center gap-1 text-[11px] leading-none">
                  {n === 1600 && <strong>1.600</strong>}
                  <span className={`w-full rounded-t-sm ${n === 1600 ? 'bg-[#80592a]' : 'bg-ink/25'}`} style={{ height: `${n / 16}px` }} />
                  <span className="muted">{m}</span>
                </span>
              ))}
            </div>
          </div>
          <div className="mt-9 rounded-2xl bg-ink p-6 text-cream a4:mt-[9mm] a4:p-7">
            <p className="text-[17px] leading-relaxed">Kad bi samo <strong className="text-brass">jedna od sto</strong> tih pretraga završila za Vašim stolom, to je oko <strong className="text-brass">45 novih dolazaka mjesečno</strong>. A gost koji je zadovoljan sljedeći put dolazi i bez Googlea.</p>
          </div>
          <p className="muted mt-5 mb-4 text-[13px] leading-relaxed">Izvor: Google Ads, pretrage iz Crne Gore, decembar 2025 – novembar 2026. Brojimo pretrage, ne ljude. „Oko 4.500“ je zbir prva dva pojma. Jedan od sto je primjer, ne prognoza.</p>
        </Sheet>

        <Sheet n={3}>
          <H2>Danas ih Google šalje drugima</H2>
          <Lead>Provjerili smo 30. decembra 2026. šta vidi gost sa telefonom u ruci.</Lead>
          <div className="mt-9 grid gap-6 a4:mt-[9mm] a4:grid-cols-2 a4:gap-[9mm]">
            <div className="border-t line pt-5">
              <p className="muted text-[15px]">Traži „restoran podgorica“</p>
              <h3 className="mt-2 font-display text-[1.900rem] leading-tight">Atriuma nema na prvoj strani</h3>
              <p className="muted mt-2 text-[15px] leading-relaxed">Prva tri mjesta na mapi drže restorani koji svi imaju svoj sajt. Ispod njih su još četiri sajta podgoričkih restorana.</p>
            </div>
            <div className="border-t line pt-5">
              <p className="muted text-[15px]">Traži baš Vas, po imenu</p>
              <h3 className="mt-2 font-display text-[1.900rem] leading-tight">Prvi rezultat je tuđa adresa</h3>
              <p className="muted mt-2 text-[15px] leading-relaxed">Vodi na atrium.digitalnimeni.me. Na mapi postoje dva profila Atriuma, pa se ocjene i fotografije mogu dijeliti na dva mjesta.</p>
            </div>
          </div>
          <div className="mt-10 rounded-2xl bg-cream p-6 text-ink a4:mt-[7mm] a4:p-6">
            <p className="text-[13px] text-[#5d5548]">Primjer kako Vaš rezultat može da izgleda</p>
            <p className="mt-3 text-sm text-[#5d5548]">https://{DOMAIN}</p>
            <p className="mt-1 text-xl leading-snug font-semibold text-[#80592a]">Atrium Gastro Bar | Restoran i dostava, Blok 9, Podgorica</p>
            <p className="mt-1 text-[15px] leading-relaxed">Doručak, biftek i roštilj, burgeri, pizza i kokteli u Bloku 9. Naruči direktno, po cijenama iz lokala. Svakog dana 07:00–00:00.</p>
          </div>
          <div className="mt-10 grid gap-9 text-[15px] leading-snug a4:mt-[7mm] a4:grid-cols-2 a4:gap-[9mm]">
            {[
              ['Već ugrađeno u sajt', [`Svih ${MENU.length} stavki je tekst koji Google čita, ne slika`, 'Adresa, radno vrijeme, telefon i meni upisani tako da ih Google razumije', 'Naslovi i opisi sa jelima, Blokom 9 i Podgoricom', 'Stranica koja se na telefonu brzo otvara']],
              ['Radimo čim potvrdite sajt', ['Otvaramo sajt Googleu i prijavljujemo ga za pretragu', 'Povezujemo ga sa Vašim Google profilom i mapom', 'Prijavljujemo dupli profil, da ocjene budu na jednom mjestu', 'Pratimo po kojim riječima Vas gosti nalaze']],
            ].map(([h, list]) => (
              <div key={h as string}>
                <h3 className="gold text-lg font-semibold">{h}</h3>
                <ul className="mt-3 grid">{(list as string[]).map((x) => <li key={x} className="border-t line py-3">{x}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="muted mt-6 mb-4 text-[13px] leading-relaxed">Prvo mjesto niko pošten ne garantuje, jer odlučuju i recenzije i konkurencija. Bez svog sajta u toj trci ne učestvujete. Provjera: Google za Crnu Goru, telefon, prvih deset rezultata.</p>
        </Sheet>

        <Sheet light n={4}>
          <H2>Više gostiju znači i bolju cijenu</H2>
          <Lead>Restoran koji se lako nađe ne mora da spušta cijene da bi napunio stolove. Evo gdje se sajt vidi na računu.</Lead>
          <div className="mt-10 grid gap-x-10 gap-y-7 a4:mt-[10mm] a4:grid-cols-2">
            {[
              ['Google dovodi nove goste', 'Čovjek koji traži večeru, pizzu ili dostavu nađe Vas, a ne samo konkurenciju. Turista meni čita na engleskom.'],
              ['Veća cijena i veći račun', 'Kad je potražnja veća od broja stolova, cijenu određujete Vi. Biftek sa dobrom slikom, opisom i preporučenim pićem lakše se poruči nego red u PDF-u.'],
              ['Zarada bez posrednika', 'Stalni gost koji Vas već zna naručuje direktno. Provizija koja je išla aplikaciji ostaje Vama.'],
              ['Više popunjenih stolova', 'Rezervacija, poziv, WhatsApp i put do lokala su na dodir, i dok ste zatvoreni. Privatna sala ima svoj upit za proslave, od 6 do 30 osoba.'],
            ].map(([h, p], i) => (
              <div key={h} className="grid grid-cols-[2.4rem_1fr] border-t line pt-4"><span className="gold font-display text-3xl leading-none">{i + 1}</span><div><h3 className="text-lg font-semibold">{h}</h3><p className="muted mt-1 text-[15px] leading-relaxed">{p}</p></div></div>
            ))}
          </div>
          <table className="mt-9 w-full border-collapse text-left text-[15px] leading-snug a4:mt-[9mm]">
            <thead><tr className="muted text-sm"><th className="w-[24%] pb-3 font-normal"><span className="sr-only">Tema</span></th><th className="pr-5 pb-3 font-normal">Trenutno</th><th className="gold pb-3 font-semibold">Vaš novi sajt</th></tr></thead>
            <tbody>
              {[
                ['Adresa', 'Poddomen tuđe firme, Instagram i Facebook', "Vaš domen, upisan na Vas"],
                ['Google', 'Pretraga po imenu vodi na tuđi sajt', 'Pretraga vodi pravo kod Vas, uz jela i radno vrijeme'],
                ['Narudžbe', 'Telefon ili aplikacija sa provizijom', 'Direktno u Vaš panel, 0% provizije'],
                ['Rezervacije', 'Neko mora da podigne slušalicu', 'Gost upiše sto i kad ste zatvoreni'],
                ['Strani gosti', 'Objave su uglavnom na našem jeziku', 'Cijeli meni i na engleskom, jednim dodirom'],
                ['Kontrola', 'Zavisite od pravila i cijena drugih', 'Meni, gosti i narudžbe su Vaši'],
              ].map(([a, b, c]) => <tr key={a} className="border-t line align-top"><th className="py-3 pr-4 font-semibold">{a}</th><td className="muted py-2.5 pr-5">{b}</td><td className="py-3">{c}</td></tr>)}
            </tbody>
          </table>
        </Sheet>

        <Sheet light n={5}>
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

        <Sheet n={6}>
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

        <Sheet light n={7}>
          <H2>Izračunajte koliko Vam ostaje</H2>
          <Lead>Glovo na svojoj stranici za Crnu Goru navodi naknadu od 30% kada oni dostavljaju i 15% kada gost sam preuzima. Na Vašem sajtu provizije nema.</Lead>
          <div className="mt-8 a4:mt-[8mm]"><Savings /></div>
          <div className="mt-7 grid gap-6 text-[15px] leading-relaxed a4:grid-cols-2 a4:gap-10">
            <p><strong>Šta sa svojim vozačem?</strong> Iz ove razlike se prvo plaća on. Sve preko toga ostaje Vama, a kod ličnog preuzimanja nema ni tog troška.</p>
            <p><strong>Ne morate gasiti aplikaciju.</strong> Ona dovodi nove goste, a stalni gosti, koji Vas već znaju, mogu da naruče direktno.</p>
          </div>
          <p className="muted mt-5 mb-4 text-[13px] leading-relaxed">Primjer, ne prognoza: 35 narudžbi sedmično po 20 € i naknada od 30% su polazni brojevi, unesite svoje na internet verziji ponude. Bez PDV-a i troška dostave. Glovo navodi da se naknade razlikuju po gradu, a Vaš ugovor može imati drugu stopu. Izvor: <Source href="https://sell.glovoapp.com/me/sr/services/pricing/">sell.glovoapp.com</Source>, 30. 12. 2026.</p>
        </Sheet>

        <Sheet n={8}>
          <H2>Dok se stari sajt učita, Vaš gost je već naručio</H2>
          <Lead>Zato ne koristimo zastarjela rješenja. Sajt je na savremenoj Next.js tehnologiji, jer Google mjeri koliko se brzo stranica otvori na telefonu i to koristi pri rangiranju.</Lead>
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

        <Sheet light n={9}>
          <H2>Sve je uključeno. Vi samo kuvate.</H2>
          <Lead>Ne kupujete obećanje, sajt je već napravljen. Kad potvrdite meni, cijene i fotografije, za 24 do 48 sati radi na Vašem domenu.</Lead>
          <div className="mt-9 rounded-2xl bg-ink p-7 text-cream a4:mt-[9mm] a4:p-9">
            <p className="text-sand">Vaša adresa na internetu</p>
            <p className="mt-1 font-display text-[2.3rem] leading-tight break-words text-brass a4:text-[4.2rem]">{DOMAIN}</p>
            <p className="mt-3 max-w-[52ch] text-[17px] leading-relaxed">Domen i hosting su <strong>besplatni prvu godinu</strong>. Od Vašeg prometa ne uzimamo procenat, ni sada ni kasnije. Uz njih ide i adresa kontakt@{DOMAIN}.</p>
          </div>
          <div className="mt-9 grid gap-9 a4:mt-[9mm] a4:grid-cols-[1fr_78mm] a4:gap-[9mm]">
            <ul className="grid content-start text-[15px]">
              {['Sajt na crnogorskom i engleskom', 'Digitalni meni sa QR kodom za svaki sto', 'Naručivanje za dostavu i preuzimanje', 'Panel za narudžbe i rezervacije', 'Ekran za vozača i praćenje na mapi', 'Upis za privatnu salu i proslave', 'Kompletna priprema za Google i mapu'].map((x) => <li key={x} className="border-t line py-3 a4:py-[4.2mm]">{x}</li>)}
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
            <h2 className="mt-72 max-w-[14ch] font-display text-[3.2rem] leading-none a4:mt-[82mm] a4:text-[5rem]">Naručite sami, pa odlučite.</h2>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-sand">Ovaj demo je pripremljen samo za Atrium. Dok Vi razmišljate, neko u Podgorici upravo traži gdje da jede.</p>
            <ol className="mt-9 grid gap-6 a4:mt-[9mm] a4:grid-cols-3 a4:gap-8">
              {[
                ['Isprobajte demo', 'Dodajte burger u korpu i ispratite ga do vrata.'],
                ['Pošaljite fotografije', 'Uz njih potvrdite meni i cijene. Ostalo radimo mi.'],
                ['Otvaramo sajt', `Za 24 do 48 sati, na adresi ${DOMAIN}.`],
              ].map(([h, p], i) => <li key={h} className="border-t line pt-4"><span className="gold font-display text-3xl">{i + 1}</span><h3 className="mt-1 text-lg font-semibold">{h}</h3><p className="muted mt-1 text-[15px] leading-snug">{p}</p></li>)}
            </ol>
            <div className="mt-12 grid gap-8 rounded-2xl bg-cream p-7 text-ink a4:mt-auto a4:grid-cols-[1fr_auto] a4:items-center a4:p-9">
              <div>
                <p className="text-[#5d5548]">Pozovite ili pišite</p>
                <p className="mt-2 font-display text-4xl leading-tight a4:text-5xl"><a href={TEL}>+382 68 122 010</a></p>
                <p className="mt-2 text-lg"><a href="mailto:kontakt@nanostar.me">kontakt@nanostar.me</a></p>
                <p className="text-lg"><a href="https://nanostar.me">nanostar.me</a></p>
                <div className="mt-5 flex flex-wrap gap-3 print:hidden">
                  <a href={WHATSAPP} className="btn bg-ink text-cream"><MessageCircle aria-hidden="true" className="size-5" />Pišite na WhatsApp</a>
                  <a href={TEL} className="btn border border-ink/30"><PhoneIcon aria-hidden="true" className="size-5" />Pozovite</a>
                </div>
              </div>
              <a href={SITE_URL} className="flex items-center gap-5 a4:flex-col a4:gap-3">
                <span role="img" aria-label="QR kod za demo sajt" className="block size-32 shrink-0" dangerouslySetInnerHTML={{ __html: qr }} />
                <span className="text-sm font-semibold">Skenirajte i isprobajte</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <nav aria-label="Kontakt" className="offer-cta">
        <a href={WHATSAPP} className="btn btn-brass btn-small"><MessageCircle aria-hidden="true" className="size-5" />WhatsApp</a>
        <a href={TEL} className="btn btn-line btn-small"><PhoneIcon aria-hidden="true" className="size-5" />Pozovite</a>
      </nav>
    </div>
  );
}
