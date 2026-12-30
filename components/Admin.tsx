'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Bell, BellOff, ExternalLink, Phone, QrCode } from 'lucide-react';
import { linkTo, put, setStatus, trackingLink, useNow, useRoom } from '@/lib/client';
import { APP_COMMISSION, DRIVERS, IS_DEMO, ZONES, euro } from '@/lib/config';
import { courier } from '@/lib/geo';
import { dayOf, timeOf } from '@/lib/hours';
import { useLang } from '@/lib/lang';
import { CATEGORIES, MENU } from '@/lib/menu';
import type { Order, Reservation } from '@/lib/types';
import { LangToggle } from './Bits';
import { STATUS, isActive, itemName, telHref } from './order-ui';
import StaffGate from './StaffGate';
import Wordmark from './Wordmark';

const LiveMap = dynamic(() => import('./LiveMap'), { ssr: false, loading: () => <div className="atrium-map size-full" /> });
type Room = ReturnType<typeof useRoom>;

function OrderCard({ order, now }: { order: Order; now: number }) {
  const { t, lang } = useLang();
  const age = Math.max(0, Math.round((now - order.created) / 60_000));
  const pickup = order.kind === 'pickup';
  const zone = ZONES.find((z) => z.id === order.zone)?.name;

  const main =
    order.status === 'received' ? { label: t('Prihvati i počni pripremu', 'Accept and start'), to: 'preparing' as const }
      : order.status === 'preparing' ? { label: t('Spremno za preuzimanje', 'Ready for pickup'), to: 'ready' as const }
        : isActive(order) ? { label: t('Označi dostavljeno', 'Mark delivered'), to: 'delivered' as const }
          : null;

  return (
    <article className={`panel p-5 ${order.status === 'received' ? 'border-brass' : ''}`}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-mono text-lg font-semibold">{order.code}</h3>
        <span className="text-[15px] text-sand">{isActive(order) ? t(`prije ${age} min`, `${age} min ago`) : timeOf(order.created)}</span>
      </div>
      <ul className="mt-3 grid gap-1.5">
        {order.lines.map((l, n) => (
          <li key={n}>
            <span className="font-mono text-brass">{l.qty}×</span> {itemName(l.id, lang)}
            {l.note && <span className="block pl-7 text-[15px] font-semibold text-ember">{l.note}</span>}
          </li>
        ))}
      </ul>
      <div className="mt-4 border-t rule pt-3 text-[15px] leading-relaxed text-sand">
        <p className="text-cream">{order.name}</p>
        <p>{pickup ? t('Preuzima u lokalu', 'Picks up') : `${order.address}, ${zone}`}</p>
        {order.note && <p className="text-ember">{order.note}</p>}
        <p className="mt-1 flex flex-wrap items-center justify-between gap-x-3">
          <a href={telHref(order.phone)} className="inline-flex min-h-11 items-center gap-2 font-mono whitespace-nowrap text-cream hover:text-brass"><Phone aria-hidden="true" className="size-4" />{order.phone}</a>
          <span className="font-mono whitespace-nowrap text-cream">{euro(order.total)} <span className="font-sans text-sand">{order.pay === 'card' ? t('kartica', 'card') : t('gotovina', 'cash')}</span></span>
        </p>
      </div>
      {isActive(order) && (
        <div className="mt-3 grid gap-2.5">
          {!pickup && (
            <label className="flex items-center gap-3 text-[15px] text-sand">{t('Vozač', 'Driver')}
              <select value={order.driver ?? ''} onChange={(e) => void put({ ...order, driver: e.target.value || undefined })} className="field min-h-11 py-1.5">
                <option value="">{t('Nije dodijeljen', 'Not assigned')}</option>
                {DRIVERS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </label>
          )}
          {main && <button type="button" onClick={() => void setStatus(order, main.to)} className="btn btn-brass btn-small">{main.label}</button>}
          <div className="flex justify-between text-[15px]">
            <a href={trackingLink(order)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sand hover:text-cream">{t('Praćenje', 'Tracking')}<ExternalLink aria-hidden="true" className="size-4" /></a>
            <button type="button" onClick={() => { if (window.confirm(t(`Otkazati ${order.code}?`, `Cancel ${order.code}?`))) void setStatus(order, 'cancelled'); }} className="min-h-11 text-ember hover:underline">{t('Otkaži', 'Cancel')}</button>
          </div>
        </div>
      )}
    </article>
  );
}

function Orders({ orders, now }: { orders: Order[]; now: number }) {
  const { t } = useLang();
  const columns: [string, Order[]][] = [
    [t('Nove', 'New'), orders.filter((o) => o.status === 'received')],
    [t('U kuhinji', 'In the kitchen'), orders.filter((o) => o.status === 'preparing' || o.status === 'ready')],
    [t('Na putu', 'On the way'), orders.filter((o) => o.status === 'picked' || o.status === 'onway')],
    [t('Završene danas', 'Finished today'), orders.filter((o) => !isActive(o) && dayOf(o.created) === dayOf(now))],
  ];
  return (
    <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-4">
      {columns.map(([title, list]) => (
        <section key={title} className="grid gap-4">
          <h2 className="flex items-baseline justify-between border-b rule pb-3 text-lg font-semibold">{title}<span className="font-mono text-sand">{list.length}</span></h2>
          {list.length ? list.map((o) => (
            <div key={o.key}>
              {o.status !== 'received' && <p className="mb-1.5 text-[13px] font-semibold text-brass">{t(...STATUS[o.status])}</p>}
              <OrderCard order={o} now={now} />
            </div>
          )) : <p className="py-3 text-[15px] text-sand">{t('Trenutno nema narudžbi.', 'No orders right now.')}</p>}
        </section>
      ))}
    </div>
  );
}

function Couriers({ orders, drivers, now }: { orders: Order[]; drivers: Room['drivers']; now: number }) {
  const { t } = useLang();
  const active = orders.filter((o) => o.kind === 'delivery' && isActive(o));
  const points = active.flatMap((o) => {
    const c = courier(o, o.driver ? drivers[o.driver] : undefined, now);
    const driver = DRIVERS.find((d) => d.id === o.driver)?.name;
    return [
      { id: o.key, kind: 'home' as const, label: o.code, lat: o.lat, lng: o.lng },
      ...(c ? [{ id: `car-${o.key}`, kind: 'car' as const, label: driver ?? '', ...c.point }] : []),
    ];
  });
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_20rem]">
      <LiveMap points={points} label={t('Mapa vozača', 'Driver map')} className="h-[28rem] rounded-2xl border rule lg:h-[38rem]" />
      <ul className="grid content-start gap-4">
        {DRIVERS.map((d) => {
          const mine = active.filter((o) => o.driver === d.id);
          return (
            <li key={d.id} className="panel p-5">
              <h2 className="text-lg font-semibold">{d.name}</h2>
              {mine.length ? mine.map((o) => {
                const c = courier(o, drivers[d.id], now);
                return <p key={o.key} className="mt-2 text-[15px] text-sand"><span className="font-mono text-cream">{o.code}</span> {t(...STATUS[o.status])}{c && `, ~${c.minutes} min`}</p>;
              }) : <p className="mt-2 text-[15px] text-sand">{t('Slobodan', 'Free')}</p>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Reservations({ list }: { list: Reservation[] }) {
  const { t, lang } = useLang();
  const area = { inside: t('Unutra', 'Inside'), garden: t('Bašta', 'Garden'), private: t('Privatna sala', 'Private room') };
  const state = { new: t('Nova', 'New'), confirmed: t('Potvrđena', 'Confirmed'), declined: t('Odbijena', 'Declined') };
  const day = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'sr-Latn-ME', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
  if (!list.length) return <p className="text-lg text-sand">{t('Još nema rezervacija.', 'No reservations yet.')}</p>;
  return (
    <ul className="border-t rule">
      {list.map((r) => (
        <li key={r.key} className="grid items-center gap-x-6 gap-y-2 border-b rule py-5 md:grid-cols-[11rem_1fr_auto]">
          <p className="text-lg"><span className="font-mono">{r.time}</span> <span className="text-sand">{Number.isNaN(Date.parse(r.date)) ? r.date : day.format(new Date(r.date))}</span></p>
          <div>
            <p className="font-semibold">{r.name}, {t(`${r.guests} os.`, `${r.guests} guests`)}, {area[r.area]}</p>
            {r.note && <p className="text-[15px] text-sand">{r.note}</p>}
            <p className={`text-[15px] ${r.status === 'confirmed' ? 'text-leaf' : r.status === 'new' ? 'text-brass' : 'text-ember'}`}>{state[r.status]}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={telHref(r.phone)} className="btn btn-line btn-small"><Phone aria-hidden="true" className="size-4" />{t('Pozovi', 'Call')}</a>
            {r.status !== 'confirmed' && <button type="button" onClick={() => void put({ ...r, status: 'confirmed' })} className="btn btn-brass btn-small">{t('Potvrdi', 'Confirm')}</button>}
            {r.status === 'new' && <button type="button" onClick={() => void put({ ...r, status: 'declined' })} className="btn btn-line btn-small">{t('Odbij', 'Decline')}</button>}
          </div>
        </li>
      ))}
    </ul>
  );
}

function TableQr() {
  const { t } = useLang();
  const [table, setTable] = useState('5');
  const [image, setImage] = useState('');
  async function make(e: React.FormEvent) {
    e.preventDefault();
    const { toDataURL } = await import('qrcode');
    setImage(await toDataURL(`${location.origin}/meni?sto=${table}`, { width: 720, margin: 2, color: { dark: '#0e0c0a', light: '#f4efe6' } }));
  }
  return (
    <form onSubmit={make} className="panel mb-10 flex flex-wrap items-end gap-4 p-5 sm:p-6">
      <div className="mr-auto max-w-[44ch]">
        <h2 className="text-lg font-semibold">{t('QR kod za sto', 'Table QR code')}</h2>
        <p className="mt-1 text-[15px] text-sand">{t('Gost skenira i odmah vidi meni za svoj sto.', 'Guests scan it and see the menu for their table.')}</p>
      </div>
      <label className="grid gap-1.5 text-[15px] text-sand">{t('Broj stola', 'Table number')}
        <input type="number" min={1} max={999} required value={table} onChange={(e) => { setTable(e.target.value); setImage(''); }} className="field w-28" />
      </label>
      {image ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={t(`QR kod za sto ${table}`, `QR code for table ${table}`)} width={112} height={112} className="rounded-lg" />
          <a href={image} download={`atrium-sto-${table}.png`} className="btn btn-brass btn-small">{t('Preuzmi PNG', 'Download PNG')}</a>
        </>
      ) : <button type="submit" className="btn btn-brass btn-small"><QrCode aria-hidden="true" className="size-4" />{t('Napravi', 'Create')}</button>}
    </form>
  );
}

function Availability({ soldOut }: { soldOut: Set<string> }) {
  const { t, lang } = useLang();
  return (
    <>
      <TableQr />
      <div className="gap-x-12 lg:columns-2">
        {CATEGORIES.map((cat) => (
          <section key={cat.id} className="mb-8 break-inside-avoid">
            <h2 className="mb-1 font-display text-2xl text-brass">{cat[lang]}</h2>
            {MENU.filter((m) => m.cat === cat.id).map((item) => {
              const off = soldOut.has(item.id);
              return (
                <label key={item.id} className="flex min-h-13 cursor-pointer items-center justify-between gap-4 border-b rule">
                  <span className={off ? 'text-sand line-through' : ''}>{item[lang]}</span>
                  <span className="flex items-center gap-3 text-[15px]">
                    <span className={off ? 'text-ember' : 'text-leaf'}>{off ? t('Rasprodato', 'Sold out') : t('Dostupno', 'Available')}</span>
                    <input type="checkbox" role="switch" checked={!off} onChange={() => void put({ key: `m:${item.id}`, at: 0, off: !off })} className="peer sr-only" />
                    <span aria-hidden="true" className="relative h-7 w-12 rounded-full bg-cream/20 transition-colors peer-checked:bg-leaf peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brass after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-cream after:transition-transform peer-checked:after:translate-x-5" />
                  </span>
                </label>
              );
            })}
          </section>
        ))}
      </div>
    </>
  );
}

function PhoneLink() {
  const { t } = useLang();
  const [image, setImage] = useState('');
  async function show() {
    if (image) return setImage('');
    const { toDataURL } = await import('qrcode');
    setImage(await toDataURL(linkTo('/vozac'), { width: 480, margin: 2, color: { dark: '#0e0c0a', light: '#f4efe6' } }));
  }
  return (
    <div className="relative">
      <button type="button" onClick={show} aria-expanded={Boolean(image)} className="btn btn-line btn-small"><QrCode aria-hidden="true" className="size-4" />{t('Vozač na telefonu', 'Driver on a phone')}</button>
      {image && (
        <div className="panel absolute top-14 right-0 z-50 w-64 p-4 text-center shadow-2xl shadow-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={t('QR kod za ekran vozača', 'QR code for the driver screen')} width={224} height={224} className="mx-auto rounded-lg" />
          <p className="mt-3 text-[15px] text-sand">{t('Skeniraj telefonom. Oba ekrana prate iste narudžbe.', 'Scan with a phone. Both screens follow the same orders.')}</p>
        </div>
      )}
    </div>
  );
}

function beep(audio: AudioContext) {
  [660, 880].forEach((hz, n) => {
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    const from = audio.currentTime + n * 0.18;
    tone.frequency.value = hz;
    gain.gain.setValueAtTime(0.25, from);
    gain.gain.exponentialRampToValueAtTime(0.001, from + 0.35);
    tone.connect(gain).connect(audio.destination);
    tone.start(from);
    tone.stop(from + 0.36);
  });
}

function Panel() {
  const { t } = useLang();
  const { orders, reservations, soldOut, drivers, online } = useRoom(3000);
  const now = useNow(1000);
  const [tab, setTab] = useState<'orders' | 'map' | 'tables' | 'menu'>('orders');
  const [sound, setSound] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const heard = useRef<Set<string> | null>(null);

  const fresh = useMemo(() => orders.filter((o) => o.status === 'received').map((o) => o.key).join(), [orders]);
  useEffect(() => {
    const keys = fresh.split(',').filter(Boolean);
    if (heard.current && sound && audio.current && keys.some((k) => !heard.current!.has(k))) beep(audio.current);
    heard.current = new Set([...(heard.current ?? []), ...keys]);
  }, [fresh, sound]);

  function toggleSound() {
    if (!sound) {
      audio.current ??= new AudioContext();
      beep(audio.current);
    }
    setSound(!sound);
  }

  if (now === null) return null;
  const today = orders.filter((o) => dayOf(o.created) === dayOf(now) && o.status !== 'cancelled');
  const revenue = today.reduce((sum, o) => sum + o.total, 0);
  // Pickup orders would not have gone through a delivery app, so they save nothing.
  const saved = Math.round(today.filter((o) => o.kind === 'delivery').reduce((sum, o) => sum + o.total, 0) * APP_COMMISSION);
  const newTables = reservations.filter((r) => r.status === 'new').length;
  const tabs = [
    ['orders', t('Dostave', 'Deliveries'), orders.filter(isActive).length],
    ['map', t('Mapa vozača', 'Driver map'), 0],
    ['tables', t('Rezervacije', 'Reservations'), newTables],
    ['menu', t('Meni', 'Menu'), soldOut.size],
  ] as const;

  return (
    <>
      <header className="border-b rule">
        <div className="shell flex min-h-18 flex-wrap items-center gap-x-4 gap-y-2 py-3">
          <a href="/" className="mr-auto"><Wordmark className="w-28" /></a>
          <span role="status" className={`text-[15px] ${online ? 'text-leaf' : 'text-ember'}`}>{online ? t('Uživo', 'Live') : t('Nema veze, pokušavam ponovo', 'Offline, retrying')}</span>
          <button type="button" aria-pressed={sound} onClick={toggleSound} className="btn btn-line btn-small">
            {sound ? <Bell aria-hidden="true" className="size-4" /> : <BellOff aria-hidden="true" className="size-4" />}{sound ? t('Zvuk uključen', 'Sound on') : t('Uključi zvuk', 'Turn sound on')}
          </button>
          <PhoneLink />
          <LangToggle />
        </div>
      </header>
      <main className="shell py-8 lg:py-10">
        <h1 className="sr-only">{t('Panel restorana', 'Restaurant panel')}</h1>
        <dl className="grid gap-px overflow-hidden rounded-2xl border rule bg-brass/15 sm:grid-cols-[1fr_1fr_2fr]">
          <div className="bg-coal p-5 sm:p-6"><dt className="text-[15px] text-sand">{t('Narudžbe danas', 'Orders today')}</dt><dd className="mt-1 font-mono text-3xl">{today.length}</dd></div>
          <div className="bg-coal p-5 sm:p-6"><dt className="text-[15px] text-sand">{t('Promet danas', 'Revenue today')}</dt><dd className="mt-1 font-mono text-3xl">{euro(revenue)}</dd></div>
          <div className="bg-ash p-5 sm:p-6">
            <dt className="text-[15px] text-sand">{t('Ušteda na provizijama', 'Saved on commission')}</dt>
            <dd className="mt-1 font-mono text-3xl text-brass">+{euro(saved)}</dd>
            <dd className="mt-1 text-[15px] text-sand">{t('Procjena: toliko bi od dostava danas uzela aplikacija sa 30% provizije.', 'Estimate: what an app with a 30% commission would have taken from today’s deliveries.')}</dd>
          </div>
        </dl>
        <nav aria-label={t('Odjeljci', 'Sections')} className="noscroll -mx-5 my-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          {tabs.map(([id, label, n]) => (
            <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)} className="chip">{label}{n > 0 && <span className="font-mono">{n}</span>}</button>
          ))}
        </nav>
        {tab === 'orders' && <Orders orders={orders} now={now} />}
        {tab === 'map' && <Couriers orders={orders} drivers={drivers} now={now} />}
        {tab === 'tables' && <Reservations list={reservations} />}
        {tab === 'menu' && <Availability soldOut={soldOut} />}
        {IS_DEMO && <p className="mt-12 text-[15px] text-sand">{t('Demo: narudžbe vidiš samo ti i oni kojima pošalješ link. Brišu se sa servera poslije 24 sata.', 'Demo: only you and people you send the link to can see these orders. They leave the server after 24 hours.')}</p>}
      </main>
    </>
  );
}

export default function Admin() {
  return <StaffGate><Panel /></StaffGate>;
}
