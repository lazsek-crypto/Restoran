'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Check, Copy, Phone, Play } from 'lucide-react';
import { rideDemo, setStatus, trackingLink, useNow, useRoom } from '@/lib/client';
import { IS_DEMO, PHONE, PHONE_HREF, euro } from '@/lib/config';
import { courier, demoRoute } from '@/lib/geo';
import { timeOf } from '@/lib/hours';
import { useLang } from '@/lib/lang';
import type { OrderStatus } from '@/lib/types';
import { isActive, itemName } from './order-ui';

const LiveMap = dynamic(() => import('./LiveMap'), { ssr: false, loading: () => <div className="atrium-map size-full" /> });

const NEXT: Partial<Record<OrderStatus, OrderStatus>> = { received: 'preparing', preparing: 'ready', onway: 'delivered', picked: 'delivered' };

export default function Tracking({ code }: { code: string }) {
  const { t, lang } = useLang();
  const { orders, drivers, ready, online } = useRoom(3000);
  const now = useNow(1000);
  const [copied, setCopied] = useState(false);
  const sample = code === 'primjer';
  const order = sample ? (orders.find((o) => o.status === 'onway') ?? orders.find((o) => o.kind === 'delivery')) : orders.find((o) => o.code === code);
  const point = order && now !== null ? courier(order, order.driver ? drivers[order.driver] : undefined, now) : null;

  const home = order?.kind === 'delivery' ? order : null;
  const points = [
    ...(home ? [{ id: 'home', kind: 'home' as const, label: t('Tvoja adresa', 'Your address'), lat: home.lat, lng: home.lng }] : []),
    ...(point ? [{ id: 'car', kind: 'car' as const, label: t('Kurir', 'Courier'), ...point.point }] : []),
  ];

  if (!order) {
    return (
      <div className="shell grid min-h-[60vh] content-center justify-items-start gap-5 py-20">
        <h1 className="font-display text-5xl">{ready ? t('Ne nalazimo tu narudžbu', 'We cannot find that order') : t('Učitavam narudžbu…', 'Loading your order…')}</h1>
        {ready && (
          <>
            <p className="max-w-[50ch] text-lg text-sand">{t(`Provjeri da li je link cijeli, ili pozovi ${PHONE}.`, `Check that the link is complete, or call ${PHONE}.`)}</p>
            <a href={`/meni`} className="btn btn-brass">{t('Nazad na meni', 'Back to the menu')}</a>
          </>
        )}
      </div>
    );
  }

  const pickup = order.kind === 'pickup';
  const at = (...s: OrderStatus[]) => s.map((x) => order.times[x]).find(Boolean);
  const steps = [
    { label: t('Primljeno', 'Received'), time: order.created },
    { label: t('Kuhinja priprema', 'In the kitchen'), time: at('preparing', 'ready', 'picked', 'onway', 'delivered') },
    pickup ? { label: t('Spremno za preuzimanje', 'Ready for pickup'), time: at('ready', 'delivered') } : { label: t('Kurir je na putu', 'Courier on the way'), time: at('onway', 'delivered') },
    { label: pickup ? t('Preuzeto', 'Picked up') : t('Dostavljeno', 'Delivered'), time: at('delivered') },
  ];
  const current = steps.reduce((last, s, n) => (s.time ? n : last), 0);
  const waiting = now === null ? null : Math.max(5, Math.ceil((order.created + (pickup ? 20 : 30) * 60_000 - now) / 60_000));
  const minutes = point ? point.minutes : waiting;

  const headline =
    order.status === 'cancelled' ? t('Narudžba je otkazana', 'The order was cancelled')
      : order.status === 'delivered' ? t('Prijatno!', 'Enjoy your meal!')
        : point && point.minutes === 0 ? t('Kurir je stigao', 'The courier has arrived')
          : pickup && order.status === 'ready' ? t('Spremno, čekamo te', 'Ready, come and get it')
            : minutes === null ? t('Narudžba je primljena', 'Order received')
              : t(`Stiže za oko ${minutes} min`, `About ${minutes} min to go`);

  async function copy() {
    try {
      await navigator.clipboard.writeText(trackingLink(order!));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  }

  return (
    <div className="shell grid gap-8 py-10 lg:grid-cols-12 lg:py-14">
      <div className="lg:col-span-5">
        <p className="font-mono text-brass">{order.code}</p>
        <h1 aria-live="polite" className="mt-2 font-display text-[clamp(2.75rem,5vw,4.250rem)] leading-[1]">{headline}</h1>
        {!online && <p className="mt-3 text-ember">{t('Nema veze, pokušavam ponovo.', 'Offline, retrying.')}</p>}

        {order.status !== 'cancelled' && (
          <ol className="mt-9">
            {steps.map((step, n) => {
              const done = n <= current;
              const live = n === current && isActive(order);
              return (
                <li key={step.label} aria-current={live ? 'step' : undefined} className="relative grid grid-cols-[2.5rem_1fr_auto] items-start pb-7 last:pb-0">
                  {n < 3 && <span aria-hidden="true" className={`absolute top-7 bottom-0 left-[.8rem] w-px ${n < current ? 'bg-brass' : 'bg-cream/20'}`} />}
                  <span aria-hidden="true" className={`grid size-[1.65rem] place-items-center rounded-full border ${done ? 'border-brass bg-brass text-ink' : 'border-cream/30'} ${live ? 'pulse-dot' : ''}`}>
                    {done && <Check className="size-4" />}
                  </span>
                  <span className={done ? 'text-lg font-semibold' : 'text-lg text-sand'}>{step.label}</span>
                  <span className="font-mono leading-7 text-sand">{done && step.time ? timeOf(step.time) : ''}</span>
                </li>
              );
            })}
          </ol>
        )}

        {IS_DEMO && isActive(order) && (
          <div className="mt-8 flex flex-wrap items-center gap-3 rounded-xl border border-brass/40 bg-brass/10 p-4">
            <span className="mr-auto text-[15px] text-sand">{t('Demo: pomjeri narudžbu dalje', 'Demo: move the order along')}</span>
            {!pickup && (
              <button type="button" onClick={() => void rideDemo(order)} className="btn btn-brass btn-small"><Play aria-hidden="true" className="size-4" />{t('Pokreni vožnju', 'Start the ride')}</button>
            )}
            {(NEXT[order.status] || pickup) && (
              <button type="button" onClick={() => void setStatus(order, NEXT[order.status] ?? 'delivered')} className="btn btn-line btn-small">{t('Sljedeći korak', 'Next step')}</button>
            )}
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={PHONE_HREF} className="btn btn-line btn-small"><Phone aria-hidden="true" className="size-4" />{PHONE}</a>
          <button type="button" onClick={copy} className="btn btn-line btn-small">
            <Copy aria-hidden="true" className="size-4" /><span aria-live="polite">{copied ? t('Link je kopiran', 'Link copied') : t('Kopiraj link', 'Copy link')}</span>
          </button>
        </div>
      </div>

      <div className="grid content-start gap-6 lg:col-span-7">
        <LiveMap points={points} routes={IS_DEMO && home ? [demoRoute(home)] : []} label={t('Mapa dostave', 'Delivery map')} className="h-[26rem] w-full rounded-2xl border rule lg:h-[34rem]" />
        <section className="panel p-6" aria-label={t('Račun', 'Receipt')}>
          <ul className="grid gap-2.5">
            {order.lines.map((l, n) => (
              <li key={n} className="flex justify-between gap-4">
                <span>{l.qty} × {itemName(l.id, lang)}{l.note && <span className="block text-[15px] text-sand">{l.note}</span>}</span>
                <span className="font-mono">{euro(l.price * l.qty)}</span>
              </li>
            ))}
            <li className="flex justify-between gap-4 text-sand"><span>{pickup ? t('Preuzimanje', 'Pickup') : t('Dostava', 'Delivery')}</span><span className="font-mono">0,00 €</span></li>
          </ul>
          <p className="mt-4 flex justify-between border-t rule pt-4 text-lg font-semibold">
            <span>{order.pay === 'card' ? t('Za naplatu karticom', 'To pay by card') : t('Za naplatu u gotovini', 'To pay in cash')}</span>
            <span className="font-mono">{euro(order.total)}</span>
          </p>
          <p className="mt-3 text-[15px] text-sand">{t('Dostava bez provizije · Cijene kao u lokalu', 'No commission · Same prices as in the restaurant')}</p>
        </section>
      </div>
    </div>
  );
}
