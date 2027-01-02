'use client';

import { useState } from 'react';
import { useLang } from '@/lib/lang';
import { LangToggle } from './Bits';
import Wordmark from './Wordmark';

const ERRORS: Record<number, [string, string]> = {
  401: ['Lozinka nije tačna.', 'Wrong password.'],
  429: ['Previše pokušaja. Pokušajte ponovo za deset minuta.', 'Too many attempts. Try again in ten minutes.'],
  503: ['Lozinka za sajt još nije podešena.', 'The site password has not been set up yet.'],
};
const OFFLINE: [string, string] = ['Nema veze sa serverom. Pokušajte ponovo.', 'Could not reach the server. Try again.'];

/** Only a form: the server checks the password and sends nothing of the site without it. */
export default function SiteGate() {
  const { t } = useLang();
  const [error, setError] = useState<[string, string] | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get('password') ?? '');
    setBusy(true);
    setError(null);
    const status = await fetch('/api/ulaz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    }).then((r) => r.status, () => 0);
    if (status === 200) {
      if (location.pathname === '/ulaz') location.replace('/');
      else location.reload();
      return;
    }
    setBusy(false);
    setError(ERRORS[status] ?? OFFLINE);
  }

  return (
    <main className="grid min-h-dvh place-items-center p-5">
      <form onSubmit={submit} className="panel grid w-full max-w-sm gap-5 p-7 sm:p-9">
        <div className="flex items-start justify-between">
          <Wordmark className="w-32" />
          <LangToggle />
        </div>
        <h1 className="mt-4 font-display text-4xl">{t('Unesite lozinku', 'Enter the password')}</h1>
        <label className="grid gap-1.5 text-[15px] text-sand">{t('Lozinka', 'Password')}
          <input name="password" type="password" autoComplete="current-password" autoCapitalize="none" spellCheck={false} required autoFocus aria-invalid={!!error} className="field text-lg" />
        </label>
        {error && <p role="alert" className="text-ember">{t(...error)}</p>}
        <button type="submit" disabled={busy} className="btn btn-brass">{t('Uđi', 'Enter')}</button>
      </form>
    </main>
  );
}
