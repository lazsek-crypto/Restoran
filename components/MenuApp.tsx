'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Leaf, LocateFixed, Minus, Plus, Printer, Search, ShoppingBag, X } from 'lucide-react';
import { addToCart, clearCart, noteInCart, useCart, type CartLine } from '@/lib/cart';
import { placeOrder, trackingLink, useRoom } from '@/lib/client';
import { DELIVERY_MIN, PHONE, STREET, ZONES, euro } from '@/lib/config';
import { useLang } from '@/lib/lang';
import { CATEGORIES, ITEM, MENU, TAGS, type MenuItem } from '@/lib/menu';
import DemoNote from './DemoNote';
import Photo from './Photo';

const FILTERS = [
  ['all', 'Sve', 'All'], ['food', 'Hrana', 'Food'], ['drinks', 'Piće', 'Drinks'], ['chef', 'Preporuka šefa', "Chef's picks"], ['vege', 'Vege', 'Veggie'],
] as const;
type Filter = (typeof FILTERS)[number][0];

const SIZES = (id: string) => MENU.filter((item) => item.of === id);
const GROUP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.group]));
const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'dj');

const photoRank = (i: MenuItem) => (!i.photo ? 0 : i.photo.startsWith('stock-') ? 1 : 2);

function Stepper({ line, name }: { line: CartLine; name: string }) {
  const { t } = useLang();
  const button = 'grid size-11 place-items-center rounded-full hover:bg-cream/10';
  return (
    <div className="inline-flex items-center rounded-full border border-brass/50">
      <button type="button" className={button} onClick={() => addToCart(line.id, -1)} aria-label={t(`Manje: ${name}`, `Less: ${name}`)}><Minus className="size-4" /></button>
      <span className="min-w-6 text-center font-mono" aria-live="polite">{line.qty}</span>
      <button type="button" className={button} onClick={() => addToCart(line.id)} aria-label={t(`Više: ${name}`, `More: ${name}`)}><Plus className="size-4" /></button>
    </div>
  );
}

/** Add button, stepper, or the reason there is neither. */
function Buy({ item, cart, soldOut, table }: { item: MenuItem } & Shared) {
  const { t, lang } = useLang();
  const name = lang === 'en' ? item.en : item.me;
  const line = cart.find((l) => l.id === item.id);
  if (soldOut.has(item.id)) return <span className="inline-flex min-h-11 items-center font-semibold whitespace-nowrap text-ember">{t('Rasprodato', 'Sold out')}</span>;
  if (line) return <Stepper line={line} name={name} />;
  if (item.here && !table) return <span className="inline-flex min-h-11 items-center text-[15px] whitespace-nowrap text-sand">{t('Samo u lokalu', 'At the bar only')}</span>;
  return <button type="button" onClick={() => addToCart(item.id)} className="btn btn-line btn-small" aria-label={t(`Dodaj: ${name}`, `Add: ${name}`)}><Plus aria-hidden="true" className="size-4" />{t('Dodaj', 'Add')}</button>;
}

type Shared = { cart: CartLine[]; soldOut: Set<string>; table: string };

function Item({ item, sizes, ...shared }: { item: MenuItem; sizes: MenuItem[] } & Shared) {
  const { t, lang } = useLang();
  const all = [item, ...sizes];
  const info = [lang === 'en' ? item.den : item.dme, sizes.length ? '' : item.size].filter(Boolean).join(', ');
  const gone = all.every((i) => shared.soldOut.has(i.id));
  const drink = GROUP[item.cat] === 'drinks';
  const buy = sizes.length ? (
    <ul className="mt-2">
      {all.map((i) => (
        <li key={i.id} className="flex min-h-13 items-center justify-between gap-3">
          <span className="flex flex-col whitespace-nowrap sm:flex-1 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-[15px] text-sand">{i.size}</span><span className="font-mono">{euro(i.price)}</span>
          </span>
          <Buy item={i} {...shared} />
        </li>
      ))}
    </ul>
  ) : <Buy item={item} {...shared} />;

  if (drink && !sizes.length) {
    return (
      <li className={`lit flex items-center gap-4 border-b rule py-3 ${gone ? 'opacity-60' : ''}`}>
        {item.photo && <div className="shot size-12 shrink-0 sm:size-16 rounded-xl"><Photo name={item.photo} alt="" sizes="(min-width: 640px) 64px, 48px" square /></div>}
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-xl leading-tight">{lang === 'en' ? item.en : item.me}</h3>
          <p className="mt-0.5 text-[15px] text-sand">{info}</p>
        </div>
        <div className="flex shrink-0 items-center gap-4"><span className="font-mono whitespace-nowrap">{euro(item.price)}</span>{buy}</div>
      </li>
    );
  }
  return (
    <li className={`lit flex gap-4 border-b rule sm:gap-5 ${drink ? 'py-3' : 'py-5'} ${gone ? 'opacity-60' : ''}`}>
      {item.photo && (
        <div className="shot size-28 shrink-0 rounded-2xl sm:size-40"><Photo name={item.photo} alt="" sizes="(min-width: 640px) 160px, 112px" square /></div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className={`font-display leading-tight ${drink ? 'text-xl' : 'text-2xl'}`}>{lang === 'en' ? item.en : item.me}</h3>
          {!sizes.length && <span className="font-mono whitespace-nowrap">{euro(item.price)}</span>}
        </div>
        {info && <p className="mt-1 text-[15px] leading-relaxed text-sand">{info}</p>}
        {item.pair && <p className="mt-1 text-[15px] text-brass">{t(`Uz to: ${item.pair[0]}`, `Goes with: ${item.pair[1]}`)}</p>}
        {sizes.length > 0 && buy}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 empty:hidden">
          {item.tags.length > 0 && (
            <div className="flex flex-wrap gap-x-3 gap-y-1 pt-3 text-[13px] text-sand">
              {item.tags.map((tag) => <span key={tag} className={tag === 'chef' ? 'text-brass' : ''}>{t(...TAGS[tag])}</span>)}
            </div>
          )}
          {!sizes.length && <div className="ml-auto pt-3">{buy}</div>}
        </div>
      </div>
    </li>
  );
}

const REASONS: Record<string, [string, string]> = {
  soldout: ['Nešto iz korpe je upravo rasprodato. Ukloni to pa pošalji ponovo.', 'Something in your cart just sold out. Remove it and send again.'],
  closed: ['Kuhinja prima narudžbe od 07:00 do 23:30.', 'The kitchen takes orders from 07:00 to 23:30.'],
  breakfast: ['Doručak se služi do 13h. Ukloni ga iz korpe pa pošalji ponovo.', 'Breakfast is served until 13:00. Remove it and send again.'],
  here: ['Točena piva, koktele i žestoka pića služimo samo u lokalu. Ukloni ih za dostavu ili preuzimanje.', 'Draught beer, cocktails and spirits are served only at the bar. Remove them for delivery or pickup.'],
  busy: [`Previše narudžbi zaredom. Pozovi ${PHONE}.`, `Too many orders in a row. Call ${PHONE}.`],
};

function Checkout({ lines, total, blocked }: { lines: CartLine[]; total: number; blocked: '' | 'soldout' | 'here' }) {
  const { t } = useLang();
  const [kind, setKind] = useState<'delivery' | 'pickup'>('delivery');
  const [pin, setPin] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const missing = kind === 'delivery' ? DELIVERY_MIN - total : 0;

  function locate() {
    setLocating(true);
    navigator.geolocation?.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        setPin({ lat: coords.latitude, lng: coords.longitude });
      },
      () => {
        setLocating(false);
        setError(t('Lokacija nije dozvoljena. Dovoljna je i adresa.', 'Location was not allowed. The address is enough.'));
      },
      { timeout: 10_000 },
    );
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if ((data.phone ?? '').replace(/\D/g, '').length < 6) {
      setError(t('Upiši cijeli broj telefona.', 'Enter the full phone number.'));
      return;
    }
    setError('');
    setSending(true);
    const zone = ZONES.find((z) => z.id === data.zone) ?? ZONES[0];
    const { order, error: reason } = await placeOrder({
      kind, total,
      lines: lines.map((l) => ({ id: l.id, qty: l.qty, note: l.note?.trim() || undefined, price: ITEM.get(l.id)!.price })),
      name: data.name.trim(), phone: data.phone.trim(), address: data.address?.trim() ?? '', zone: zone.id,
      lat: pin?.lat ?? zone.lat, lng: pin?.lng ?? zone.lng, note: data.note.trim(), pay: data.pay === 'card' ? 'card' : 'cash',
    });
    if (reason) {
      setSending(false);
      setError(t(...(REASONS[reason] ?? [`Narudžba nije poslata. Pokušaj ponovo ili pozovi ${PHONE}.`, `The order was not sent. Try again or call ${PHONE}.`])));
      return;
    }
    clearCart();
    location.assign(trackingLink(order));
  }

  return (
    <form onSubmit={submit} className="grid gap-4 border-t rule pt-6">
      <div role="group" aria-label={t('Način preuzimanja', 'How you get it')} className="grid grid-cols-2 gap-1 rounded-full bg-ink p-1">
        {([['delivery', t('Dostava', 'Delivery')], ['pickup', t('Preuzimanje (0 €)', 'Pickup (€0)')]] as const).map(([value, label]) => (
          <button key={value} type="button" aria-pressed={kind === value} onClick={() => setKind(value)} className={`min-h-11 rounded-full text-[15px] font-semibold transition-colors ${kind === value ? 'bg-cream text-ink' : 'text-sand hover:text-cream'}`}>{label}</button>
        ))}
      </div>
      <DemoNote />
      <label className="grid gap-1.5 text-[15px] text-sand">{t('Ime', 'Name')}<input name="name" required maxLength={80} autoComplete="name" className="field" /></label>
      <label className="grid gap-1.5 text-[15px] text-sand">{t('Telefon', 'Phone')}<input name="phone" type="tel" required maxLength={30} autoComplete="tel" className="field" /></label>
      {kind === 'delivery' ? (
        <>
          <label className="grid gap-1.5 text-[15px] text-sand">{t('Dio grada', 'Neighbourhood')}
            <select name="zone" className="field">{ZONES.map((z) => <option key={z.id} value={z.id}>{z.name}</option>)}</select>
          </label>
          <label className="grid gap-1.5 text-[15px] text-sand">{t('Ulica, broj, ulaz i stan', 'Street, number, entrance and flat')}<input name="address" required maxLength={160} autoComplete="street-address" className="field" /></label>
          <button type="button" onClick={locate} disabled={locating} className="btn btn-line btn-small">
            <LocateFixed aria-hidden="true" className="size-4" />
            {pin ? t('Tačna lokacija je dodata', 'Exact location added') : locating ? t('Tražim…', 'Locating…') : t('Dodaj moju tačnu lokaciju', 'Add my exact location')}
          </button>
        </>
      ) : (
        <p className="text-[15px] text-sand">{t(`Preuzimaš u lokalu: ${STREET}, Blok 9.`, `Pick up at ${STREET}, Blok 9.`)}</p>
      )}
      <fieldset>
        <legend className="mb-1.5 text-[15px] text-sand">{t('Plaćanje pri preuzimanju', 'Pay when you get it')}</legend>
        <div className="flex gap-2">
          <label className="chip cursor-pointer"><input type="radio" name="pay" value="cash" defaultChecked className="sr-only" />{t('Gotovina', 'Cash')}</label>
          <label className="chip cursor-pointer"><input type="radio" name="pay" value="card" className="sr-only" />{t('Kartica', 'Card')}</label>
        </div>
      </fieldset>
      <label className="grid gap-1.5 text-[15px] text-sand">{t('Napomena (nije obavezno)', 'Note (optional)')}<input name="note" maxLength={200} className="field" /></label>
      {missing > 0 && <p className="text-[15px] text-ember">{t(`Za dostavu dodaj još ${euro(missing)}, ili izaberi preuzimanje.`, `Add ${euro(missing)} more for delivery, or choose pickup.`)}</p>}
      {blocked && <p className="text-[15px] text-ember">{t(...REASONS[blocked])}</p>}
      {error && <p role="alert" className="text-[15px] text-ember">{error}</p>}
      <button type="submit" disabled={sending || missing > 0 || blocked !== ''} className="btn btn-brass">
        {sending ? t('Šaljem…', 'Sending…') : t(`Potvrdi narudžbu, ${euro(total)}`, `Confirm order, ${euro(total)}`)}
      </button>
      <p className="text-center text-[13px] text-sand">{t('Dostava bez provizije, cijene kao u lokalu.', 'No commission, same prices as in the restaurant.')}</p>
    </form>
  );
}

function Cart({ onClose, soldOut, table }: { onClose: () => void; soldOut: Set<string>; table: string }) {
  const { t, lang } = useLang();
  const ref = useRef<HTMLDialogElement>(null);
  const lines = useCart().filter((l) => ITEM.has(l.id));
  const total = lines.reduce((sum, l) => sum + l.qty * ITEM.get(l.id)!.price, 0);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.documentElement.style.overflow = '';
    };
  }, []);

  return (
    <dialog
      ref={ref}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      aria-label={table ? t('Lista za konobara', 'List for the waiter') : t('Korpa', 'Cart')}
      className="drawer m-0 ml-auto h-dvh max-h-none w-full max-w-[30rem] overflow-y-auto overscroll-contain border-l rule bg-coal text-cream backdrop:bg-black/65"
    >
      <div className="grid gap-6 p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-3xl">{table ? t(`Sto #${table}`, `Table #${table}`) : t('Tvoja korpa', 'Your cart')}</h2>
          <button type="button" onClick={onClose} aria-label={t('Zatvori', 'Close')} className="grid size-11 place-items-center rounded-full border border-cream/25 hover:border-brass"><X className="size-5" /></button>
        </div>
        {lines.length === 0 ? (
          <p className="text-lg text-sand">{t('Još nema ničega. Dodaj jelo iz menija.', 'Nothing here yet. Add a dish from the menu.')}</p>
        ) : (
          <>
            {table && <p className="text-lg text-sand">{t('Pokaži ovaj ekran konobaru kad izabereš.', 'Show this screen to your waiter once you have chosen.')}</p>}
            <ul className="grid gap-5">
              {lines.map((line) => {
                const item = ITEM.get(line.id)!;
                const name = lang === 'en' ? item.en : item.me;
                return (
                  <li key={line.id} className="grid gap-2">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className={table ? 'text-xl font-semibold' : 'font-semibold'}>{name}</p>
                        <p className="font-mono text-[15px] text-sand">{soldOut.has(line.id) ? <span className="text-ember">{t('Rasprodato', 'Sold out')}</span> : euro(item.price * line.qty)}</p>
                      </div>
                      <Stepper line={line} name={name} />
                    </div>
                    <input value={line.note ?? ''} onChange={(e) => noteInCart(line.id, e.target.value)} maxLength={140} aria-label={t(`Napomena za kuhinju: ${name}`, `Kitchen note: ${name}`)} placeholder={t('Napomena, npr. bez luka', 'Note, e.g. no onion')} className="field" />
                  </li>
                );
              })}
            </ul>
            <p className="flex items-baseline justify-between text-xl font-semibold">{t('Ukupno', 'Total')}<span className="font-mono">{euro(total)}</span></p>
            {!table && <Checkout lines={lines} total={total} blocked={lines.some((l) => soldOut.has(l.id)) ? 'soldout' : lines.some((l) => ITEM.get(l.id)!.here) ? 'here' : ''} />}
          </>
        )}
      </div>
    </dialog>
  );
}

export default function MenuApp() {
  const { t, lang } = useLang();
  const { soldOut } = useRoom(20_000);
  const cart = useCart().filter((l) => ITEM.has(l.id));
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState(false);
  const [table, setTable] = useState('');
  const [active, setActive] = useState(CATEGORIES[0].id);
  const bar = useRef<HTMLDivElement>(null);

  // The page is prerendered, so the address is read after it is on screen.
  useEffect(() => {
    const timer = setTimeout(() => {
      const params = new URLSearchParams(location.search);
      const sto = params.get('sto') ?? '';
      if (/^\d{1,3}$/.test(sto)) setTable(sto);
      if (params.has('korpa')) setOpen(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const groups = useMemo(() => {
    const q = plain(query.trim());
    return CATEGORIES.map((cat) => ({
      cat,
      items: MENU.filter((item) => {
        if (item.cat !== cat.id || item.of) return false;
        if (filter === 'food' || filter === 'drinks') {
          if (GROUP[item.cat] !== filter) return false;
        } else if (filter !== 'all' && !item.tags.includes(filter)) return false;
        return !q || plain(`${item.me} ${item.en} ${item.dme} ${item.den} ${cat.me} ${cat.en}`).includes(q);
      }).sort((a, b) => photoRank(b) - photoRank(a)), // Atrium's own photos lead, then stock, then the printed order
    })).filter((g) => g.items.length);
  }, [query, filter]);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-30% 0px -65% 0px' },
    );
    document.querySelectorAll('[data-cat]').forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [groups]);

  useEffect(() => {
    const strip = bar.current;
    const link = strip?.querySelector<HTMLElement>(`[data-to="${active}"]`);
    if (strip && link) strip.scrollTo({ left: link.offsetLeft - strip.clientWidth / 2 + link.clientWidth / 2, behavior: 'smooth' });
  }, [active]);

  const count = cart.reduce((sum, l) => sum + l.qty, 0);
  const total = cart.reduce((sum, l) => sum + l.qty * ITEM.get(l.id)!.price, 0);

  return (
    <>
      {table && (
        <p className="bg-brass px-5 py-3 text-center font-semibold text-ink">
          {t(`Dobrodošli za sto #${table} · Atrium Blok 9`, `Welcome to table #${table} · Atrium Blok 9`)}
        </p>
      )}
      <div className="shell pt-12 pb-8 lg:pt-16">
        <h1 className="font-display text-[clamp(3rem,7vw,5.500rem)] leading-[.95]">{t('Digitalni meni', 'The menu')}</h1>
        <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-sand">
          {table
            ? t('Izaberi šta želiš, pa listu pokaži konobaru.', 'Pick what you like, then show the list to your waiter.')
            : t('Naruči direktno iz Atriuma, po cijenama iz lokala. Besplatna dostava u Bloku 9 i okolini od 15 €.', 'Order straight from Atrium at restaurant prices. Free delivery in and around Blok 9 from €15.')}
        </p>
        <p className="mt-2 max-w-[70ch] text-[15px] leading-relaxed text-sand">
          {t('Ako imaš alergiju, uvijek pitaj osoblje. Neke fotografije su ilustrativne.', 'If you have an allergy, always ask the staff. Some photos are illustrative.')}
        </p>
        <p className="mt-3 flex flex-wrap gap-x-7 text-[15px]">
          <a href={t('/atrium-meni.pdf', '/atrium-menu-en.pdf')} download className="inline-flex min-h-11 items-center gap-2 text-brass underline-offset-4 hover:underline"><Download aria-hidden="true" className="size-4" />{t('Preuzmi PDF meni', 'Download the PDF menu')}</a>
          <a href="/meni-pdf" className="inline-flex min-h-11 items-center gap-2 text-sand underline-offset-4 hover:text-cream hover:underline"><Printer aria-hidden="true" className="size-4" />{t('Printuj meni', 'Print the menu')}</a>
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-[22rem_1fr] lg:items-center">
          <label className="relative block">
            <span className="sr-only">{t('Pretraži meni', 'Search the menu')}</span>
            <Search aria-hidden="true" className="absolute top-1/2 left-4 size-5 -translate-y-1/2 text-sand" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('Pretraži meni', 'Search the menu')} className="field pl-12" />
          </label>
          <div className="noscroll -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0">
            {FILTERS.map(([value, me, en]) => (
              <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className="chip">
                {value === 'vege' && <Leaf aria-hidden="true" className="size-4" />}{t(me, en)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="sticky top-[4.55rem] z-40 border-y rule bg-ink/95 backdrop-blur-xl">
        <nav ref={bar} aria-label={t('Kategorije', 'Categories')} className="noscroll shell relative flex gap-6 overflow-x-auto">
          {groups.map(({ cat }) => (
            <a key={cat.id} href={`#${cat.id}`} data-to={cat.id} aria-current={active === cat.id || undefined} className="inline-flex min-h-14 items-center border-b-2 border-transparent text-[15px] whitespace-nowrap text-sand transition-colors hover:text-cream aria-[current=true]:border-brass aria-[current=true]:text-cream">
              {lang === 'en' ? cat.en : cat.me}
            </a>
          ))}
        </nav>
      </div>

      <div className="shell pt-6 pb-40">
        {groups.length === 0 && <p className="py-16 text-lg text-sand">{t('Nema rezultata. Probaj drugu riječ ili filter „Sve“.', 'No results. Try another word or the “All” filter.')}</p>}
        {groups.map(({ cat, items }) => (
          <section key={cat.id} id={cat.id} data-cat className="scroll-mt-32 pt-12">
            <h2 className="mb-2 font-display text-4xl text-brass italic sm:text-5xl">{lang === 'en' ? cat.en : cat.me}</h2>
            {cat.until && <p className="text-[15px] text-sand">{t(`Služi se do ${cat.until}h.`, `Served until ${cat.until}:00.`)}</p>}
            {cat.alcohol && <p className="text-[15px] text-sand">{t('Alkohol ne služimo mlađima od 18 godina.', 'No alcohol for anyone under 18.')}</p>}
            <ul className="grid lg:grid-cols-2 lg:gap-x-14">
              {items.map((item) => <Item key={item.id} item={item} sizes={SIZES(item.id)} cart={cart} soldOut={soldOut} table={table} />)}
            </ul>
          </section>
        ))}
      </div>

      {count > 0 && !open && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button type="button" onClick={() => setOpen(true)} className="toast btn btn-brass pointer-events-auto w-full max-w-md justify-between shadow-2xl shadow-black">
            <span className="flex items-center gap-2.5"><ShoppingBag aria-hidden="true" className="size-5" />{table ? t('Lista za konobara', 'List for the waiter') : t('Korpa', 'Cart')} ({count})</span>
            <span className="font-mono">{euro(total)}</span>
          </button>
        </div>
      )}
      {open && <Cart onClose={() => setOpen(false)} soldOut={soldOut} table={table} />}
    </>
  );
}
