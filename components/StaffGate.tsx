'use client';

import { useState, useSyncExternalStore } from 'react';
import { login, useRoom } from '@/lib/client';
import { DEMO_PIN, IS_DEMO } from '@/lib/config';
import { useLang } from '@/lib/lang';
import { LangToggle } from './Bits';
import Wordmark from './Wordmark';

const KEY = 'atrium-staff';
const EVENT = 'atrium-staff';
const subscribe = (notify: () => void) => {
  window.addEventListener(EVENT, notify);
  return () => window.removeEventListener(EVENT, notify);
};
const read = () => {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
};

/**
 * In the demo the PIN is a formality: the data behind it is the visitor's own
 * sandbox. In live mode the server checks it and sends no orders without it.
 */
export default function StaffGate({ children }: { children: React.ReactNode }) {
  const { t } = useLang();
  const { staff, ready } = useRoom(30_000);
  const unlocked = useSyncExternalStore(subscribe, read, () => false);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  if (IS_DEMO ? unlocked : staff) return children;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const pin = String(new FormData(e.currentTarget).get('pin') ?? '');
    setBusy(true);
    const ok = IS_DEMO ? pin === DEMO_PIN : await login(pin);
    setBusy(false);
    setFailed(!ok);
    if (ok && IS_DEMO) {
      try {
        sessionStorage.setItem(KEY, '1');
      } catch {}
      window.dispatchEvent(new Event(EVENT));
    }
  }

  return (
    <main className="grid min-h-dvh place-items-center p-5">
      <form onSubmit={submit} className="panel grid w-full max-w-sm gap-5 p-7 sm:p-9">
        <div className="flex items-start justify-between">
          <a href="/"><Wordmark className="w-32" /></a>
          <LangToggle />
        </div>
        <h1 className="mt-4 font-display text-4xl">{t('Ulaz za osoblje', 'Staff sign-in')}</h1>
        <label className="grid gap-1.5 text-[15px] text-sand">PIN
          <input name="pin" type="password" inputMode={IS_DEMO ? 'numeric' : undefined} autoComplete="current-password" required autoFocus aria-invalid={failed} className="field text-center font-mono text-2xl tracking-[.4em]" />
        </label>
        {failed && <p role="alert" className="text-ember">{t('PIN nije tačan.', 'Wrong PIN.')}</p>}
        <button type="submit" disabled={busy || !ready} className="btn btn-brass">{t('Uđi', 'Sign in')}</button>
        {IS_DEMO && <p className="text-center text-[15px] text-sand">Demo PIN: <span className="font-mono text-cream">{DEMO_PIN}</span></p>}
      </form>
    </main>
  );
}
