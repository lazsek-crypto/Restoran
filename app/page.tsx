import type { Metadata } from 'next';
import { ArrowUpRight, Download, Facebook, Instagram, Phone, Star } from 'lucide-react';
import { CartNudge, MapOnDemand, QuickAdd } from '@/components/Bits';
import DemoNote from '@/components/DemoNote';
import { EventPlanner, ReservationForm } from '@/components/Forms';
import Motion from '@/components/Motion';
import Photo from '@/components/Photo';
import { Footer, Header, MobileBar } from '@/components/Shell';
import T from '@/components/T';
import {
  ATRIUM, CITY, DIRECTIONS_URL, EMAIL, FACEBOOK, INSTAGRAM, PHONE, PHONE_HREF, RATING, REVIEW_COUNT, REVIEWS_URL, SITE_URL, STREET, euro,
} from '@/lib/config';
import { CATEGORIES, ITEM, MENU, type PhotoName } from '@/lib/menu';

export const dynamic = 'force-static';
export const metadata: Metadata = { alternates: { canonical: SITE_URL } };

// No aggregateRating: Google does not accept a rating that a business marks up
// about itself, and copying Google's own is against the rules. It is plain text.
const schema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  '@id': `${SITE_URL}#restaurant`,
  name: 'Atrium Gastro Bar',
  alternateName: 'Atrium Lounge Bar',
  url: SITE_URL,
  image: `${SITE_URL}/og.jpg`,
  telephone: '+38267129020',
  email: EMAIL,
  address: { '@type': 'PostalAddress', streetAddress: `${STREET}, Blok 9`, addressLocality: 'Podgorica', postalCode: '81000', addressCountry: 'ME' },
  geo: { '@type': 'GeoCoordinates', latitude: ATRIUM.lat, longitude: ATRIUM.lng },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '07:00',
    closes: '00:00',
  },
  acceptsReservations: true,
  hasMenu: `${SITE_URL}/meni`,
  sameAs: [FACEBOOK, INSTAGRAM],
};

const DAY: { time: string; photo: PhotoName; me: [string, string]; en: [string, string]; className: string }[] = [
  { time: '07:00–13:00', photo: 'fit', me: ['Jutro i doručak', 'Kafa, omleti i tople priganice. Doručak služimo do 13h.'], en: ['Morning and breakfast', 'Coffee, omelettes and warm priganice. Breakfast is served until 13:00.'], className: 'lg:mt-24' },
  { time: '13:00–17:00', photo: 'enterijer', me: ['Gastro ručak', 'Pašte, rižota, burgeri i piletina, i za poslovni sastanak.'], en: ['Gastro lunch', 'Pasta, risotto, burgers and chicken, good for a meeting too.'], className: 'lg:mt-12' },
  { time: '17:00–00:00', photo: 'vece', me: ['Večera i lounge', 'Biftek, točeno pivo i kokteli dok se blok polako smiruje.'], en: ['Dinner and lounge', 'Steak, draught beer and cocktails while the block winds down.'], className: '' },
];

const MARQUEE = ['DORUČAK', 'BIFTEK I ROŠTILJ', 'BURGERI', 'PIZZA I PASTA', 'TOČENO PIVO', 'KOKTELI', 'DIREKTNA DOSTAVA', 'BAŠTA', 'PRIVATNA SALA'];

const external = { target: '_blank', rel: 'noopener noreferrer' };

function Head({ index, me, en, children }: { index: React.ReactNode; me: React.ReactNode; en: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div data-rise className="mb-10 grid gap-x-10 gap-y-4 lg:mb-14 lg:grid-cols-12">
      <p className="font-mono text-[13px] tracking-wide text-brass lg:col-span-12">{index}</p>
      <h2 className="font-display text-[clamp(2.5rem,5.500vw,4.500rem)] leading-[1] lg:col-span-7"><T me={me} en={en} /></h2>
      {children && <p className="max-w-[48ch] self-end text-lg leading-relaxed text-sand lg:col-span-5">{children}</p>}
    </div>
  );
}

const idx = (n: string, me: string, en: string) => <>{n} / <T me={me} en={en} /></>;

export default function AtriumPage() {
  const steak = ITEM.get('taljata')!;
  const others = ['mix-kobasica', 'losos', 'atrium-burger', 'atrium-pizza'].map((id) => ITEM.get(id)!);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main>
        <section id="top" className="relative isolate flex min-h-[calc(100svh-11rem)] items-end overflow-hidden lg:min-h-[46rem] lg:items-center">
          <div data-drift className="absolute inset-x-0 -top-[13%] -z-10 h-[68%] lg:top-0 lg:left-auto lg:h-full lg:w-[64%]">
            <Photo name="hero" alt="Atrium burger na terasi, uveče" sizes="(min-width: 1024px) 64vw, 100vw" priority position="50% 78%" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#0e0c0a_45%,rgb(14_12_10/.55)_58%,transparent_76%)] lg:bg-[linear-gradient(to_top,#0e0c0a,transparent_22%),linear-gradient(to_right,#0e0c0a_37%,rgb(14_12_10/.6)_55%,transparent_78%)]" />
          <div className="shell pt-44 pb-12 lg:py-20">
            <h1 className="max-w-[17ch] font-display text-[clamp(2.75rem,6.600vw,5.750rem)] leading-[.98] tracking-[-0.01em]">
              <T
                me={<>Jutarnja kafa, vrhunski <em className="text-brass">gastro</em> sto i večernji lounge u srcu Bloka 9.</>}
                en={<>Morning coffee, a serious <em className="text-brass">gastro</em> table and a late lounge in the heart of Blok 9.</>}
              />
            </h1>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`/meni`} className="btn btn-brass"><T me="Naruči iz menija" en="Order from the menu" /></a>
              <a href="#rezervacije" className="btn btn-line bg-ink/40"><T me="Rezerviši sto" en="Book a table" /></a>
            </div>
            <p className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] text-cream/90">
              <a href={REVIEWS_URL} {...external} className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
                <Star aria-hidden="true" className="size-4 fill-brass text-brass" />
                <span><strong>{RATING}</strong> <T me={`(${REVIEW_COUNT} Google recenzija)`} en={`(${REVIEW_COUNT} Google reviews)`} /></span>
              </a>
              <span><T me="Direktna dostava, bez provizije" en="Direct delivery, no commission" /></span>
            </p>
          </div>
        </section>

        <div className="marquee-wrap overflow-hidden border-y rule py-5" aria-hidden="true">
          <div className="marquee flex w-max font-display text-2xl text-sand">
            {[0, 1].map((n) => (
              <div key={n} className="flex">
                {MARQUEE.map((word) => <span key={word} className="flex items-center whitespace-nowrap after:mx-7 after:size-1.5 after:rotate-45 after:bg-brass">{word}</span>)}
              </div>
            ))}
          </div>
        </div>

        <section className="py-20 lg:py-32">
          <div className="shell">
            <Head index={idx('01', 'Ritam dana', 'Rhythm of the day')} me="Isti sto, tri različita raspoloženja" en="Same table, three different moods">
              <T me="Otvoreno je svakog dana od sedam ujutru do ponoći, a kuhinja radi do 23:30." en="Open every day from seven in the morning until midnight. The kitchen runs until 23:30." />
            </Head>
            <div className="grid gap-10 md:grid-cols-3 md:gap-5">
              {DAY.map((part) => (
                <article key={part.time} data-rise className={part.className}>
                  <div className="shot aspect-[4/5] rounded-2xl">
                    <Photo name={part.photo} alt="" sizes="(min-width: 768px) 30vw, 92vw" />
                  </div>
                  <p className="mt-5 font-mono text-[13px] text-brass">{part.time}</p>
                  <h3 className="mt-1 font-display text-3xl"><T me={part.me[0]} en={part.en[0]} /></h3>
                  <p className="mt-2 max-w-[36ch] leading-relaxed text-sand"><T me={part.me[1]} en={part.en[1]} /></p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="jelovnik" className="border-t rule py-20 lg:py-32">
          <div className="shell">
            <Head index={idx('02', 'Jelovnik', 'The menu')} me="Izdvajamo iz menija" en="From the menu">
              <T me="Cijena na sajtu je ista kao cijena u lokalu." en="The price here is the price at the table." />
            </Head>
            <div className="grid gap-5 lg:grid-cols-2">
              <article data-rise className="panel spot lit flex flex-col overflow-hidden">
                <div className="shot min-h-80 flex-1 rounded-t-[1.25rem] sm:min-h-[26rem]">
                  <Photo name="taljata" alt="Biftek taljata sa parmezanom i rukolom" sizes="(min-width: 1024px) 46vw, 92vw" />
                </div>
                <div className="flex flex-wrap items-end justify-between gap-5 p-6 sm:p-8">
                  <div>
                    <h3 className="font-display text-4xl"><T me={steak.me} en={steak.en} /></h3>
                    <p className="mt-2 max-w-[38ch] text-sand"><T me={steak.dme} en={steak.den} /></p>
                    <p className="mt-2 text-[15px] text-brass"><T me={`Uz to: ${steak.pair?.[0]}`} en={`Goes with: ${steak.pair?.[1]}`} /></p>
                  </div>
                  <div className="flex items-center gap-5">
                    <span className="font-mono text-2xl">{euro(steak.price)}</span>
                    <QuickAdd id={steak.id} name={steak.me} />
                  </div>
                </div>
              </article>
              <div className="grid gap-5 sm:grid-cols-2">
                {others.map((item) => (
                  <article key={item.id} data-rise className="panel spot lit flex flex-col overflow-hidden">
                    <div className="shot aspect-[4/3] rounded-t-[1.25rem]">
                      <Photo name={item.photo!} alt={item.me} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-[1.700rem] leading-tight"><T me={item.me} en={item.en} /></h3>
                        <span className="font-mono whitespace-nowrap">{euro(item.price)}</span>
                      </div>
                      <p className="mt-1.5 mb-4 text-[15px] leading-relaxed text-sand"><T me={item.dme} en={item.den} /></p>
                      <div className="mt-auto"><QuickAdd id={item.id} name={item.me} /></div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <nav aria-label="Kategorije menija" data-rise className="mt-14 grid border-t rule sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
              {CATEGORIES.map((cat) => (
                <a key={cat.id} href={`/meni#${cat.id}`} className="group flex min-h-16 items-center justify-between gap-4 border-b rule font-display text-2xl transition-colors hover:text-brass sm:odd:pr-6 lg:odd:pr-0">
                  <T me={cat.me} en={cat.en} />
                  <span className="font-mono text-[13px] text-sand">{MENU.filter((m) => m.cat === cat.id && !m.of).length}</span>
                </a>
              ))}
            </nav>
            <p className="mt-6 text-[15px] text-brass">
              {([['me', '/atrium-meni.pdf', 'Preuzmi PDF meni'], ['en', '/atrium-menu-en.pdf', 'Download the PDF menu']] as const).map(([lang, href, label]) => (
                <span key={lang} data-l={lang} lang={lang === 'en' ? 'en' : undefined}>
                  <a href={href} download className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"><Download aria-hidden="true" className="size-4" />{label}</a>
                </span>
              ))}
            </p>
          </div>
        </section>

        <section id="dostava" className="border-t rule bg-coal py-20 lg:py-32">
          <div className="shell">
            <Head index={idx('03', 'Direktna dostava', 'Direct delivery')} me="Od naše kuhinje do tvojih vrata" en="From our kitchen to your door">
              <T me="Naručuješ direktno od nas, bez aplikacija i skrivenih taksi. Dostava u Bloku 9 i okolini je besplatna za narudžbe od 15 €." en="You order straight from us, with no apps and no hidden fees. Delivery in and around Blok 9 is free from €15." />
            </Head>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <ol className="lg:col-span-5">
                {([
                  ['Izaberi iz menija', 'Dodaj jela u korpu i napiši kuhinji kako ih voliš.', 'Choose from the menu', 'Add dishes and tell the kitchen how you like them.'],
                  ['Kuhinja sprema odmah', 'Vidiš tačno kad je narudžba primljena i kad je na šporetu.', 'The kitchen starts right away', 'You see when it was accepted and when it is on the stove.'],
                  ['Prati kurira na mapi', 'Kad krene, na mapi vidiš gdje je i za koliko stiže.', 'Follow the courier on a map', 'Once it leaves, you see where it is and when it arrives.'],
                ] as const).map(([me, dme, en, den], n) => (
                  <li key={me} data-rise className="grid grid-cols-[3rem_1fr] border-b rule py-6 first:pt-0">
                    <span className="font-display text-4xl leading-none text-brass italic">{n + 1}</span>
                    <div>
                      <h3 className="text-xl font-semibold"><T me={me} en={en} /></h3>
                      <p className="mt-1.5 leading-relaxed text-sand"><T me={dme} en={den} /></p>
                    </div>
                  </li>
                ))}
                <li className="flex flex-wrap gap-3 pt-8">
                  <a href={`/meni`} className="btn btn-brass"><T me="Otvori meni" en="Open the menu" /></a>
                  <a href={`/pracenje/primjer`} className="btn btn-line"><T me="Pogledaj primjer praćenja" en="See live tracking" /></a>
                </li>
              </ol>
              <div data-rise className="panel overflow-hidden bg-ink lg:col-span-7">
                <svg viewBox="0 0 640 400" className="block w-full" role="img" aria-label="Crtež rute od Atriuma do kupca">
                  <g stroke="#c8a26a" strokeOpacity=".16" fill="none">
                    <path d="M-20 90 660 40M-20 190 660 150M-20 300 660 270M-20 385 660 360M70-20 110 420M190-20 230 420M330-20 350 420M460-20 480 420M580-20 600 420" />
                    <path d="M-20 340C120 300 150 240 260 225S470 120 660 105" strokeWidth="14" strokeOpacity=".07" />
                  </g>
                  <path id="ruta" d="M108 292 214 286 207 176 338 168 334 92 520 76" fill="none" stroke="#c8a26a" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
                  <circle cx="108" cy="292" r="9" fill="#0e0c0a" stroke="#c8a26a" strokeWidth="3" />
                  <circle cx="520" cy="76" r="9" fill="#f4efe6" />
                  <circle r="13" fill="#c8a26a" stroke="#0e0c0a" strokeWidth="4" className="route-draw" style={{ offsetPath: 'path("M108 292 214 286 207 176 338 168 334 92 520 76")', offsetDistance: '58%' }} />
                  <g fill="#f4efe6" fontSize="17" fontWeight="600">
                    <text x="70" y="330">Atrium</text>
                    <text x="478" y="48">Tvoja adresa</text>
                  </g>
                </svg>
                <div className="flex items-center justify-between gap-4 border-t rule p-5 sm:px-7">
                  <span className="text-lg font-semibold"><T me="Kurir je na putu" en="The courier is on the way" /></span>
                  <span className="font-mono text-brass">8 min</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="ambijent" className="border-t rule py-20 lg:py-32">
          <div className="shell">
            <Head index={idx('04', 'Ambijent i privatna sala', 'Space and private room')} me="Bašta, bar i sala samo za vas" en="A garden, a bar and a room of your own" />
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="grid content-start gap-5 sm:grid-cols-2 lg:col-span-7">
                {([
                  ['basta', 'Natkrivena bašta', 'Zelenilo i mir, po kiši jednako kao po suncu.', 'Covered garden', 'Greenery and quiet, in the rain as much as in the sun.', 'aspect-[4/3] sm:col-span-2', '(min-width: 1024px) 54vw, 92vw'],
                  ['bar', 'Bar i enterijer', 'Topla svjetla, točeno pivo i kokteli do ponoći.', 'Bar and interior', 'Warm light, draught beer and cocktails until midnight.', 'aspect-[4/5]', '(min-width: 1024px) 27vw, (min-width: 640px) 46vw, 92vw'],
                  ['privatna-sala', 'Privatna sala', 'Za poslovne ručkove i proslave, od 6 do 30 osoba.', 'Private room', 'For business lunches and celebrations, 6 to 30 people.', 'aspect-[4/5]', '(min-width: 1024px) 27vw, (min-width: 640px) 46vw, 92vw'],
                ] as const).map(([photo, me, dme, en, den, ratio, sizes]) => (
                  <figure key={photo} data-rise className={`shot rounded-2xl ${ratio}`}>
                    <Photo name={photo} alt="" sizes={sizes} />
                    <figcaption className="absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-ink via-ink/75 to-transparent p-6 pt-24 sm:p-8 sm:pt-28">
                      <span className="block font-display text-3xl sm:text-4xl"><T me={me} en={en} /></span>
                      <span className="mt-1 block text-cream/85"><T me={dme} en={den} /></span>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <div id="privatna-sala" className="lg:col-span-5">
                <div className="lg:sticky lg:top-28"><EventPlanner /></div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t rule bg-coal py-20 lg:py-32">
          <div className="shell grid items-center gap-12 lg:grid-cols-12">
            <div data-rise className="lg:col-span-4">
              <p className="font-mono text-[13px] text-brass">{idx('05', 'Utisci', 'Reviews')}</p>
              <p className="mt-4 font-display text-[8rem] leading-[.8]">{RATING}</p>
              <p className="mt-6 text-lg text-sand"><T me={`Prosjek iz ${REVIEW_COUNT} Google recenzija`} en={`Average of ${REVIEW_COUNT} Google reviews`} /></p>
              <a href={REVIEWS_URL} {...external} className="btn btn-line mt-6"><T me="Pročitaj na Googleu" en="Read on Google" /><ArrowUpRight aria-hidden="true" className="size-4" /></a>
            </div>
            <figure data-rise className="lg:col-span-8">
              <blockquote className="font-display text-[clamp(2rem,4.200vw,3.500rem)] leading-[1.12]">
                <T me="„Hrana je odlična, a porcije prevelike. Sve u svemu, preukusno.“" en="“The food is great; portions are too big; overall delicious.”" />
              </blockquote>
              <figcaption className="mt-6 text-sand"><T me="Uroš B., Google recenzija, prevod sa engleskog" en="Uroš B., Google review, shortened" /></figcaption>
              <p className="mt-8 max-w-[52ch] border-t rule pt-6 leading-relaxed text-sand">
                <T me="Gosti u recenzijama najčešće pominju ručak, dostavu, prijatan ambijent, ljubazno osoblje i pizzu." en="Guests most often mention lunch, delivery, the cosy atmosphere, friendly staff and pizza." />
              </p>
            </figure>
          </div>
        </section>

        <section id="rezervacije" className="border-t rule py-20 lg:py-32">
          <div className="shell">
            <Head index={idx('06', 'Rezervacije', 'Reservations')} me="Sačuvaj svoj sto" en="Keep a table for yourself" />
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="panel p-6 sm:p-8 lg:col-span-7">
                <DemoNote className="mb-6" />
                <ReservationForm />
              </div>
              <div id="kontakt" className="grid content-start gap-6 lg:col-span-5">
                <MapOnDemand />
                <div className="grid gap-1 text-lg">
                  <p>{STREET}, Blok 9, {CITY}</p>
                  <p className="text-sand"><T me="Svakog dana 07:00–00:00, kuhinja do 23:30" en="Every day 07:00–00:00, kitchen until 23:30" /></p>
                  <p><a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center break-all text-brass underline-offset-4 hover:underline">{EMAIL}</a></p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href={PHONE_HREF} className="btn btn-brass"><Phone aria-hidden="true" className="size-5" />{PHONE}</a>
                  <a href={DIRECTIONS_URL} {...external} className="btn btn-line"><T me="Kako do nas" en="Directions" /></a>
                </div>
                <div className="flex gap-6 border-t rule pt-4">
                  <a href={INSTAGRAM} {...external} className="inline-flex min-h-11 items-center gap-2 hover:text-brass"><Instagram aria-hidden="true" className="size-5" />Instagram <ArrowUpRight aria-hidden="true" className="size-4" /></a>
                  <a href={FACEBOOK} {...external} className="inline-flex min-h-11 items-center gap-2 hover:text-brass"><Facebook aria-hidden="true" className="size-5" />Facebook <ArrowUpRight aria-hidden="true" className="size-4" /></a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CartNudge />
      <MobileBar />
      <Motion />
    </>
  );
}
