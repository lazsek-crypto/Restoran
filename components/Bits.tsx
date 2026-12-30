'use client';

import { useState, useSyncExternalStore } from 'react';
import { Check, MapPin, Plus } from 'lucide-react';
import { addToCart, useCart } from '@/lib/cart';
import { CITY, MAP_EMBED_URL, STREET } from '@/lib/config';
import { restaurantStatus } from '@/lib/hours';
import { setLang, useLang } from '@/lib/lang';

export function LangToggle() {
  const { lang } = useLang();
  return (
    <button
      type="button"
      onClick={() => setLang(lang === 'en' ? 'me' : 'en')}
      aria-label={lang === 'en' ? 'ME / EN, prebaci na crnogorski' : 'ME / EN, switch to English'}
      className="inline-flex min-h-11 items-center gap-1.5 px-2 font-mono text-[13px] text-sand hover:text-cream"
    >
      <span className={lang === 'me' ? 'text-brass' : ''}>ME</span>
      <span aria-hidden="true">/</span>
      <span className={lang === 'en' ? 'text-brass' : ''}>EN</span>
    </button>
  );
}

const subscribe = (notify: () => void) => {
  const timer = setInterval(notify, 30_000);
  return () => clearInterval(timer);
};
const read = () => {
  const { open, kitchen } = restaurantStatus(new Date());
  return kitchen ? 'kitchen' : open ? 'open' : 'closed';
};

/** The page is prerendered, so the server cannot know the time; the slot is reserved. */
export function OpenStatus({ className = '' }: { className?: string }) {
  const { t } = useLang();
  const status = useSyncExternalStore(subscribe, read, () => '');
  const label = {
    '': '',
    kitchen: t('Otvoreno sada, dostava 25–35 min', 'Open now, delivery 25–35 min'),
    open: t('Otvoreno, kuhinja je zatvorena', 'Open, kitchen closed'),
    closed: t('Zatvoreno, otvaramo u 07:00', 'Closed, we open at 07:00'),
  }[status];
  return (
    <span className={`inline-flex min-h-5 min-w-[15.5rem] items-center gap-2 whitespace-nowrap ${className}`}>
      {status && <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${status === 'kitchen' ? 'pulse-dot bg-leaf' : 'bg-ember'}`} />}
      {label}
    </span>
  );
}

export function QuickAdd({ id, name }: { id: string; name: string }) {
  const { t } = useLang();
  const qty = useCart().find((l) => l.id === id)?.qty ?? 0;
  return (
    <button type="button" onClick={() => addToCart(id)} className={`btn btn-small ${qty ? 'btn-line' : 'btn-brass'}`}>
      {qty ? <Check aria-hidden="true" className="size-4" /> : <Plus aria-hidden="true" className="size-4" />}
      <span aria-live="polite">{qty ? t(`U korpi: ${qty}`, `In cart: ${qty}`) : t('Dodaj u korpu', 'Add to cart')}</span>
      <span className="sr-only">, {name}</span>
    </button>
  );
}

/** Appears on the home page once something is in the cart. */
export function CartNudge() {
  const { t } = useLang();
  const count = useCart().reduce((sum, l) => sum + l.qty, 0);
  if (!count) return null;
  return (
    // A plain link: the menu app must not be prefetched into the home page.
    <a href={`/meni?korpa=1`} className="toast btn btn-brass fixed right-4 bottom-20 z-50 shadow-2xl shadow-black/60 lg:right-8 lg:bottom-8">
      {t(`Završi narudžbu (${count})`, `Finish order (${count})`)}
    </a>
  );
}

/** Google's map is about a megabyte of script, so it waits for a click. */
export function MapOnDemand() {
  const { t } = useLang();
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="panel relative h-72 overflow-hidden">
      {loaded ? (
        <iframe src={MAP_EMBED_URL} title="Atrium, Google Maps" className="absolute inset-0 size-full" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <button type="button" onClick={() => setLoaded(true)} className="absolute inset-0 grid size-full place-content-center justify-items-center gap-1 p-6 transition-colors hover:bg-ash">
          <MapPin aria-hidden="true" className="mb-2 size-8 text-brass" />
          <span className="text-lg font-semibold">{t('Prikaži mapu', 'Show the map')}</span>
          <span className="text-sand">{STREET}, {CITY}</span>
        </button>
      )}
    </div>
  );
}
