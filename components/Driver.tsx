'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Navigation, Phone, Play, Satellite } from 'lucide-react';
import { put, rideDemo, setStatus, useNow, useRoom } from '@/lib/client';
import { DRIVERS, IS_DEMO, ZONES, euro } from '@/lib/config';
import { courier } from '@/lib/geo';
import { useLang } from '@/lib/lang';
import type { Order } from '@/lib/types';
import { LangToggle } from './Bits';
import { STATUS, isActive, itemName, telHref } from './order-ui';
import StaffGate from './StaffGate';
import Wordmark from './Wordmark';

const SEND_EVERY = 4000;

function Screen() {
  const { t, lang } = useLang();
  const { orders, drivers, online } = useRoom(3000);
  const now = useNow(1000);
  const [driver, setDriver] = useState<string>(DRIVERS[0].id);
  const [gps, setGps] = useState<'off' | 'waiting' | 'on' | 'denied'>('off');
  const lastSent = useRef(0);

  const mine = orders.filter((o) => o.driver === driver && o.kind === 'delivery' && isActive(o)).sort((a, b) => a.created - b.created);
  const riding = (mine.find((o) => o.status === 'onway') ?? mine.find((o) => o.status === 'picked'))?.key ?? '';
  const tracking = gps === 'waiting' || gps === 'on';

  // The position is sent only while an order is being carried.
  useEffect(() => {
    if (!tracking) return;
    const id = navigator.geolocation.watchPosition(
      ({ coords }) => {
        setGps('on');
        if (!riding || Date.now() - lastSent.current < SEND_EVERY) return;
        lastSent.current = Date.now();
        void put({ key: `d:${driver}`, at: 0, order: riding, lat: coords.latitude, lng: coords.longitude });
      },
      (error) => { if (error.code === error.PERMISSION_DENIED) setGps('denied'); },
      { enableHighAccuracy: true, maximumAge: 3000 },
    );
    return () => navigator.geolocation.clearWatch(id);
  }, [tracking, riding, driver]);

  const step = (o: Order) =>
    o.status === 'picked' ? { label: t('Krenuo sam', 'On my way'), to: 'onway' as const }
      : o.status === 'onway' ? { label: t('Dostavljeno', 'Delivered'), to: 'delivered' as const }
        : { label: t('Preuzeo iz kuhinje', 'Picked up from kitchen'), to: 'picked' as const };

  return (
    <div className="mx-auto min-h-dvh max-w-lg px-4 pb-10">
      <header className="flex min-h-18 items-center gap-4">
        <Wordmark className="mr-auto w-28" />
        <span role="status" className={`text-[15px] ${online ? 'text-leaf' : 'text-ember'}`}>{online ? t('Uživo', 'Live') : t('Nema veze', 'Offline')}</span>
        <LangToggle />
      </header>
      <main>
        <h1 className="sr-only">{t('Ekran za vozača', 'Driver screen')}</h1>
        <div role="group" aria-label={t('Vozač', 'Driver')} className="grid grid-cols-2 gap-1 rounded-full bg-coal p-1">
          {DRIVERS.map((d) => (
            <button key={d.id} type="button" aria-pressed={driver === d.id} onClick={() => setDriver(d.id)} className={`min-h-13 rounded-full text-lg font-semibold ${driver === d.id ? 'bg-cream text-ink' : 'text-sand'}`}>{d.name}</button>
          ))}
        </div>

        <button type="button" onClick={() => setGps(tracking ? 'off' : 'geolocation' in navigator ? 'waiting' : 'denied')} aria-pressed={tracking} className={`btn mt-3 w-full ${gps === 'on' ? 'border border-leaf text-leaf' : 'btn-line'}`}>
          <Satellite aria-hidden="true" className="size-5" />
          {gps === 'on' ? t('GPS je uključen, isključi', 'GPS is on, turn off') : gps === 'waiting' ? t('Tražim signal…', 'Looking for a signal…') : t('Uključi pravi GPS', 'Turn on real GPS')}
        </button>
        {gps === 'denied' && <p role="alert" className="mt-2 text-ember">{t('Telefon nije dozvolio lokaciju. Uključi je u podešavanjima pregledača.', 'The phone blocked location. Allow it in the browser settings.')}</p>}

        {mine.length === 0 && (
          <div className="py-20 text-center">
            <p className="font-display text-3xl">{t('Nema dostava', 'No deliveries')}</p>
            <p className="mt-2 text-sand">{t('Nova se pojavi ovdje čim ti je restoran dodijeli.', 'A new one appears here as soon as the restaurant assigns it.')}</p>
          </div>
        )}

        <ul className="mt-5 grid gap-5">
          {mine.map((o) => {
            const next = step(o);
            const c = now === null ? null : courier(o, drivers[driver], now);
            const zone = ZONES.find((z) => z.id === o.zone)?.name;
            return (
              <li key={o.key} className="panel p-5">
                <p className="flex items-baseline justify-between"><span className="font-mono text-sand">{o.code}</span><span className="font-semibold text-brass">{t(...STATUS[o.status])}{c && `, ~${c.minutes} min`}</span></p>
                <h2 className="mt-2 text-2xl leading-snug font-bold">{o.address}</h2>
                <p className="text-lg text-sand">{zone}, {o.name}</p>
                {o.note && <p className="mt-1 text-lg text-ember">{o.note}</p>}
                <p className="my-4 flex items-baseline justify-between rounded-xl bg-ink px-4 py-3">
                  <span className="text-lg">{o.pay === 'card' ? t('Naplati karticom', 'Take card') : t('Naplati gotovinu', 'Take cash')}</span>
                  <span className="font-mono text-2xl font-semibold">{euro(o.total)}</span>
                </p>
                <p className="mb-4 text-[15px] text-sand">{o.lines.map((l) => `${l.qty}× ${itemName(l.id, lang)}`).join(', ')}</p>
                <div className="grid grid-cols-2 gap-3">
                  <a href={telHref(o.phone)} className="btn btn-line min-h-14 px-3"><Phone aria-hidden="true" className="size-5" />{t('Pozovi', 'Call')}</a>
                  <a href={`https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=${o.lat},${o.lng}`} target="_blank" rel="noopener noreferrer" className="btn btn-line min-h-14 px-3"><Navigation aria-hidden="true" className="size-5" />{t('Navigacija', 'Navigate')}</a>
                </div>
                <button type="button" onClick={() => void setStatus(o, next.to)} className="btn btn-brass mt-3 min-h-18 w-full text-xl">
                  {next.to === 'delivered' && <Check aria-hidden="true" className="size-6" />}{next.label}
                </button>
                {IS_DEMO && (
                  <button type="button" onClick={() => { setGps('off'); void rideDemo(o); }} className="btn mt-2 w-full text-sand hover:text-cream"><Play aria-hidden="true" className="size-5" />{t('Simuliraj vožnju (demo)', 'Simulate the ride (demo)')}</button>
                )}
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}

export default function Driver() {
  // The demo opens straight away: the data is the visitor's own sandbox.
  return IS_DEMO ? <Screen /> : <StaffGate><Screen /></StaffGate>;
}
