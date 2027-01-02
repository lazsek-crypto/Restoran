import type { Metadata } from 'next';
import { toString as qrSvg } from 'qrcode';
import PrintBar from '@/components/PrintBar';
import T from '@/components/T';
import Wordmark from '@/components/Wordmark';
import { CITY, PHONE, SITE_URL, STREET, euro } from '@/lib/config';
import { CATEGORIES } from '@/lib/menu';
import { KINDS, PAGES, groupsOf, type Pick, type Row } from '@/lib/print-menu';
import './print.css';

export const dynamic = 'force-static';
export const metadata: Metadata = {
  title: 'Meni za štampu',
  description: 'Meni Atrium Gastro Bara u A4 formatu, za štampu i preuzimanje u PDF-u.',
  alternates: { canonical: `${SITE_URL}/meni` },
  robots: { index: false, follow: true },
};

// Fixed, unlike SITE_URL: once printed, the code cannot follow a change of domain.
const PRINTED_URL = 'https://www.atriumgastrobar.me';
const TOTAL = PAGES.length + 2;
const two = (n: number) => String(n).padStart(2, '0');

function Dish({ row: { item, sizes }, drink }: { row: Row; drink: boolean }) {
  const chef = item.tags.includes('chef');
  const text = !drink || !(item.dme in KINDS || item.dme === 'Voda');
  return (
    <li className={`pm-dish ${chef ? 'pm-chef' : ''}`}>
      {chef && <p className="pm-pick"><T me="Preporuka šefa" en="Chef’s pick" /></p>}
      <div className="pm-line">
        <h3>
          <T me={item.me} en={item.en} />
          {item.tags.includes('vege') && <abbr title="Vege">V</abbr>}
          {item.tags.includes('hot') && <abbr><T me="Ljuto" en="Spicy" /></abbr>}
        </h3>
        <p className="pm-prices">
          {sizes.map((s) => <span key={s.price}>{s.size && <small>{s.size}</small>}<b>{euro(s.price)}</b></span>)}
        </p>
      </div>
      {text && item.dme && <p className="pm-desc"><T me={item.dme} en={item.den} /></p>}
    </li>
  );
}

function Section({ pick, wide = false }: { pick: Pick; wide?: boolean }) {
  const cat = CATEGORIES.find((c) => c.id === pick.cat)!;
  const [me, en] = pick.title ?? [cat.me, cat.en];
  const drink = cat.group === 'drinks';
  return (
    <section className={`pm-section ${wide ? 'pm-wide' : ''} ${drink ? 'pm-drinks' : ''}`} data-section={pick.cat}>
      <header>
        <h2><T me={me} en={en} /></h2>
        {cat.until && <p><T me={`Služimo do ${cat.until}h`} en={`Served until ${cat.until}:00`} /></p>}
      </header>
      {groupsOf(pick).map(({ kind, rows }, _, all) => {
        const half = Math.ceil(rows.length / 2);
        const lists = wide ? [rows.slice(0, half), rows.slice(half)] : [rows];
        return (
          <div key={kind} className="pm-group">
            {all.length > 1 && KINDS[kind] && <h4><T me={KINDS[kind][0]} en={KINDS[kind][1]} /></h4>}
            {lists.map((list, n) => <ul key={n}>{list.map((row) => <Dish key={row.item.id} row={row} drink={drink} />)}</ul>)}
          </div>
        );
      })}
    </section>
  );
}

/** The A of the wordmark, an arch without a crossbar, repeated outwards until the frame cuts it. */
function Arches({ low = false }: { low?: boolean }) {
  return (
    <svg className={`pm-arches ${low ? 'pm-arches-low' : ''}`} viewBox="0 0 188 130" preserveAspectRatio={low ? 'xMidYMax meet' : 'xMidYMax slice'} fill="none" stroke="currentColor" aria-hidden="true">
      {[104, 93, 80.500, 66.500, 51, 34, 15].map((y, n) => (
        <path key={y} d={`M${94 - (132 - y) * 0.950} 132 94 ${y} ${94 + (132 - y) * 0.950} 132`} strokeWidth={n === 0 ? 1.300 : 0.350} strokeLinejoin="bevel" />
      ))}
    </svg>
  );
}

export default async function PrintMenuPage() {
  const qr = await qrSvg(PRINTED_URL, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#161310', light: '#0000' } });

  return (
    <div className="pm">
      <PrintBar />
      <main>
        <section className="pm-page pm-cover">
          <div className="pm-frame">
            <Wordmark className="pm-logo" />
            <p className="pm-tagline"><T me="Od jutarnje kafe do večernjeg koktela" en="From morning coffee to evening cocktails" /></p>
            <Arches />
            <p className="pm-cover-foot"><span>Podgorica</span><span><T me="Svakog dana 07–00h" en="Every day 07:00–00:00" /></span></p>
          </div>
        </section>

        {PAGES.map((page, n) => (
          <section key={page.theme[0]} className="pm-page" style={{ '--gap': `${page.gap}mm` } as React.CSSProperties}>
            <p className="pm-running"><T me={page.theme[0]} en={page.theme[1]} /></p>
            <div className="pm-body">
              {page.blocks.map((block, b) => 'wide' in block
                ? <Section key={b} pick={block.wide} wide />
                : <div key={b} className="pm-cols">{block.cols.map((col, c) => <div key={c}>{col.map((pick) => <Section key={pick.title?.[0] ?? pick.cat} pick={pick} />)}</div>)}</div>)}
            </div>
            {page.arches && <Arches low />}
            <footer className="pm-foot">
              <span>ATRIUM · Podgorica</span>
              {page.note
                ? <span className="pm-key"><T me={page.note[0]} en={page.note[1]} /></span>
                : n < 7 && <span className="pm-key"><T me="V vege · Za alergene pitajte osoblje" en="V vegetarian · Ask our staff about allergens" /></span>}
              <span>{two(n + 2)} / {TOTAL}</span>
            </footer>
          </section>
        ))}

        <section className="pm-page pm-back">
          <div className="pm-back-top">
            <h2><T me={<>Vidimo se<br /><em>u Atriumu.</em></>} en={<>See you<br /><em>at Atrium.</em></>} /></h2>
            <p><T me="Skenirajte kod za digitalni meni, dostavu i rezervacije." en="Scan the code for the digital menu, delivery and reservations." /></p>
            <a href={PRINTED_URL} className="pm-qr" aria-label={PRINTED_URL} dangerouslySetInnerHTML={{ __html: qr }} />
            <p className="pm-url">www.atriumgastrobar.me</p>
          </div>
          <div className="pm-facts">
            <div><h3><T me="Adresa" en="Address" /></h3><p>{STREET}<br />{CITY}</p></div>
            <div><h3><T me="Radno vrijeme" en="Hours" /></h3><p><T me={<>Svakog dana 07:00–00:00<br />Kuhinja do 23:30</>} en={<>Every day 07:00–00:00<br />Kitchen until 23:30</>} /></p></div>
            <div><h3><T me="Telefon" en="Phone" /></h3><p>{PHONE}</p></div>
            <div><h3><T me="Napomena" en="Note" /></h3><p><T me={<>Demo prijedlog,<br />nije zvanični meni</>} en={<>Demo proposal,<br />not an official menu</>} /></p></div>
          </div>
          <p className="pm-allergens">
            <T
              me="Jela mogu sadržati gluten, jaja, mlijeko, ribu, plodove mora, orašaste plodove, kikiriki, soju, celer, senf i susam. Ako imate alergiju ili intoleranciju, recite osoblju prije narudžbe. Cijene su u eurima."
              en="Dishes may contain gluten, eggs, milk, fish, seafood, nuts, peanuts, soy, celery, mustard and sesame. If you have an allergy or intolerance, tell our staff before ordering. Prices are in euros."
            />
          </p>
          <footer className="pm-foot"><span>ATRIUM · Podgorica</span><span>{TOTAL} / {TOTAL}</span></footer>
        </section>
      </main>
    </div>
  );
}
