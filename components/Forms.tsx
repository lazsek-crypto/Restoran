'use client';

import { useState } from 'react';
import { CalendarCheck, MessageCircle } from 'lucide-react';
import DemoNote from './DemoNote';
import { PHONE, WHATSAPP } from '@/lib/config';
import { dayOf } from '@/lib/hours';
import { useLang } from '@/lib/lang';
import type { Reservation } from '@/lib/types';

type Draft = Omit<Reservation, 'key' | 'at' | 'created' | 'status'>;
type Status = 'idle' | 'sending' | 'sent' | 'failed';

// The order system is loaded on submit, not with the page.
async function send(draft: Draft): Promise<Status> {
  const { placeReservation } = await import('@/lib/client');
  return (await placeReservation(draft)) ? 'failed' : 'sent';
}

const TIMES = Array.from({ length: 33 }, (_, n) => `${String(7 + (n >> 1)).padStart(2, '0')}:${n % 2 ? '30' : '00'}`);
const digits = (value: string) => value.replace(/\D/g, '').length;

function Label({ text, children, className = '' }: { text: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`grid content-start gap-1.5 text-[15px] text-sand ${className}`}>
      {text}
      {children}
    </label>
  );
}

function Result({ status }: { status: Status }) {
  const { t } = useLang();
  return (
    <p role="status" className="min-h-6 text-[15px]">
      {status === 'sent' && <span className="text-leaf">{t('Rezervacija je upisana. Vidi se odmah u panelu restorana.', 'Reservation saved. It shows in the restaurant panel right away.')}</span>}
      {status === 'failed' && <span className="text-ember">{t(`Nije poslato. Pokušaj ponovo ili pozovi ${PHONE}.`, `Not sent. Try again or call ${PHONE}.`)}</span>}
    </p>
  );
}

export function ReservationForm() {
  const { t } = useLang();
  const [status, setStatus] = useState<Status>('idle');
  const [phoneError, setPhoneError] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (digits(data.phone) < 6) {
      setPhoneError(true);
      form.querySelector<HTMLInputElement>('[name=phone]')?.focus();
      return;
    }
    setPhoneError(false);
    setStatus('sending');
    const result = await send({
      name: data.name.trim(), phone: data.phone.trim(), date: data.date, time: data.time,
      guests: Number(data.guests), area: data.area as Draft['area'], note: data.note.trim(),
    }).catch((): Status => 'failed');
    setStatus(result);
    if (result === 'sent') form.reset();
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <Label text={t('Ime', 'Name')}><input name="name" required maxLength={80} autoComplete="name" className="field" /></Label>
      <Label text={t('Telefon', 'Phone')}>
        <input name="phone" type="tel" required maxLength={30} autoComplete="tel" className="field" aria-invalid={phoneError} />
        {phoneError && <span className="text-ember">{t('Upiši cijeli broj telefona.', 'Enter the full phone number.')}</span>}
      </Label>
      <Label text={t('Datum', 'Date')}>
        <input name="date" type="date" required className="field" onFocus={(e) => { e.currentTarget.min = dayOf(Date.now()); }} />
      </Label>
      <div className="grid grid-cols-2 gap-4">
        <Label text={t('Vrijeme', 'Time')}>
          <select name="time" defaultValue="20:00" className="field">{TIMES.map((time) => <option key={time}>{time}</option>)}</select>
        </Label>
        <Label text={t('Osoba', 'Guests')}>
          <select name="guests" defaultValue="2" className="field">{Array.from({ length: 30 }, (_, n) => <option key={n}>{n + 1}</option>)}</select>
        </Label>
      </div>
      <fieldset className="sm:col-span-2">
        <legend className="mb-1.5 text-[15px] text-sand">{t('Gdje želiš da sjediš', 'Where would you like to sit')}</legend>
        <div className="flex flex-wrap gap-2">
          {([['inside', t('Unutra', 'Inside')], ['garden', t('Bašta', 'Garden')], ['private', t('Privatna sala', 'Private room')]] as const).map(([value, label]) => (
            <label key={value} className="chip cursor-pointer">
              <input type="radio" name="area" value={value} defaultChecked={value === 'inside'} className="sr-only" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <Label text={t('Napomena (nije obavezno)', 'Note (optional)')} className="sm:col-span-2"><input name="note" maxLength={200} className="field" /></Label>
      <div className="grid gap-3 sm:col-span-2">
        <button type="submit" disabled={status === 'sending'} className="btn btn-brass">
          <CalendarCheck aria-hidden="true" className="size-5" />
          {status === 'sending' ? t('Šaljem…', 'Sending…') : t('Rezerviši sto', 'Book a table')}
        </button>
        <Result status={status} />
      </div>
    </form>
  );
}

const EVENTS = [['Poslovni ručak', 'Business lunch'], ['Rođendan / Proslava', 'Birthday / Party'], ['Porodična večera', 'Family dinner']] as const;
const MENUS = [['Mesni', 'Meat'], ['Riblji', 'Fish'], ['Mix & Vina', 'Mix & wine']] as const;

export function EventPlanner() {
  const { t, lang } = useLang();
  const n = lang === 'en' ? 1 : 0;
  const [event, setEvent] = useState(0);
  const [menu, setMenu] = useState(0);
  const [guests, setGuests] = useState(12);

  const message = t(
    `Zdravo, zanima me privatna sala. ${EVENTS[event][0]}, ${guests} osoba, meni: ${MENUS[menu][0]}. Koji su slobodni termini?`,
    `Hello, I am interested in the private room. ${EVENTS[event][1]}, ${guests} guests, menu: ${MENUS[menu][1]}. Which dates are free?`,
  );

  const group = (title: string, options: readonly (readonly [string, string])[], value: number, pick: (i: number) => void) => (
    <div role="group" aria-label={title}>
      <p className="mb-2 text-[15px] text-sand">{title}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o, index) => (
          <button key={o[0]} type="button" aria-pressed={value === index} onClick={() => pick(index)} className="chip">{o[n]}</button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="panel spot grid gap-6 p-6 sm:p-8">
      <h3 className="font-display text-3xl">{t('Isplaniraj proslavu', 'Plan your event')}</h3>
      {group(t('Povod', 'Occasion'), EVENTS, event, setEvent)}
      <label className="grid gap-2 text-[15px] text-sand">
        <span className="flex items-baseline justify-between">
          {t('Broj gostiju', 'Guests')}
          <output className="font-mono text-2xl text-cream">{guests}</output>
        </span>
        <input type="range" min={6} max={30} value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="h-11 w-full accent-brass" />
      </label>
      {group(t('Meni', 'Menu'), MENUS, menu, setMenu)}
      <p className="rounded-xl bg-ink p-4 text-[15px] leading-relaxed text-sand">{message}</p>
      <DemoNote />
      <a href={`${WHATSAPP}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="btn btn-brass">
        <MessageCircle aria-hidden="true" className="size-5" />
        {t('Pošalji upit na WhatsApp', 'Send on WhatsApp')}
      </a>
    </div>
  );
}
