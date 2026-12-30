'use client';

import { useState } from 'react';
import { APP_COMMISSION } from '@/lib/config';

const DAYS = 30;
const money = (n: number) => `${Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, '.')} €`;

/** The commission sum on paper. On screen the owner can put in their own numbers; the PDF prints whatever is set. */
export default function Savings() {
  const [orders, setOrders] = useState(10);
  const [basket, setBasket] = useState(20);
  const month = orders * basket * DAYS;
  const fee = month * APP_COMMISSION;
  const rows = [
    { name: 'Preko aplikacije', keep: month - fee, note: `${money(fee)} ode na proviziju`, share: (1 - APP_COMMISSION) * 100 },
    { name: 'Preko Vašeg sajta', keep: month, note: '0 € provizije', share: 100 },
  ];
  const slider = 'mt-2 h-11 w-full accent-[#80592a] print:hidden';
  return (
    <div>
      <div className="grid gap-4 a4:grid-cols-3">
        <label className="border-t line pt-3">
          <span className="muted block text-sm">Narudžbi dnevno</span>
          <output className="font-display text-4xl">{orders}</output>
          <input type="range" min={2} max={60} value={orders} onChange={(e) => setOrders(+e.target.value)} className={slider} />
        </label>
        <label className="border-t line pt-3">
          <span className="muted block text-sm">Prosječna narudžba</span>
          <output className="font-display text-4xl">{basket} €</output>
          <input type="range" min={8} max={60} value={basket} onChange={(e) => setBasket(+e.target.value)} className={slider} />
        </label>
        <div className="border-t line pt-3">
          <span className="muted block text-sm">Promet od dostave, {DAYS} dana</span>
          <span className="font-display text-4xl">{money(month)}</span>
        </div>
      </div>

      <dl className="mt-8 grid gap-5">
        {rows.map((r, i) => (
          <div key={r.name}>
            <dt className="flex flex-wrap items-baseline justify-between gap-x-4"><span className="font-semibold">{r.name}</span><span className="muted text-sm">{r.note}</span></dt>
            <dd className="mt-2 h-14 rounded-lg bg-ink/10">
              <span className={`flex h-full items-center rounded-lg px-4 font-display text-2xl whitespace-nowrap text-cream ${i ? 'bg-ink' : 'bg-[#80592a]'}`} style={{ width: `${r.share}%` }}>ostaje {money(r.keep)}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 grid gap-6 rounded-2xl bg-ink p-7 text-cream a4:grid-cols-[1fr_auto] a4:items-end">
        <p className="max-w-[24ch] text-lg leading-snug">Razlika za godinu dana, uz iste narudžbe i iste cijene</p>
        <p className="font-display text-6xl leading-none whitespace-nowrap text-brass a4:text-7xl">{money(fee * 12)}</p>
      </div>
    </div>
  );
}
