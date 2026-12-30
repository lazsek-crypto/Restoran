'use client';

import { useState } from 'react';
import { APP_COMMISSION } from '@/lib/config';

const WEEKS = 52;
const money = (n: number) => `${Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, '.')} €`;

const payback = (days: number) =>
  days <= 14 ? `${days} ${days % 10 === 1 && days !== 11 ? 'dan' : 'dana'}` : days < 365 ? `oko ${Math.ceil(days / 7)} sedm.` : 'preko godinu dana';

/** The commission sum on paper. On screen the owner can put in their own numbers; the PDF prints whatever is set. */
export default function Savings() {
  const [orders, setOrders] = useState(35);
  const [basket, setBasket] = useState(20);
  const [cost, setCost] = useState('');
  const kept = basket * APP_COMMISSION; // per order
  const year = orders * kept * WEEKS;
  const invested = Number(cost);
  const month = (orders * basket * WEEKS) / 12;
  const rows = [
    { name: 'Preko aplikacije', keep: month * (1 - APP_COMMISSION), note: `${money(month * APP_COMMISSION)} mjesečno ode na proviziju`, share: (1 - APP_COMMISSION) * 100 },
    { name: 'Preko Vašeg sajta', keep: month, note: '0 € provizije', share: 100 },
  ];
  const slider = 'mt-2 h-11 w-full accent-[#80592a] print:hidden';
  return (
    <div>
      <div className="grid gap-6 a4:grid-cols-2">
        <label className="border-t line pt-3">
          <span className="muted block text-sm">Narudžbi sedmično koje pređu na Vaš sajt</span>
          <output className="font-display text-4xl">{orders}</output>
          <input type="range" min={5} max={200} step={5} value={orders} onChange={(e) => setOrders(+e.target.value)} className={slider} />
        </label>
        <label className="border-t line pt-3">
          <span className="muted block text-sm">Prosječan račun</span>
          <output className="font-display text-4xl">{basket} €</output>
          <input type="range" min={8} max={60} value={basket} onChange={(e) => setBasket(+e.target.value)} className={slider} />
        </label>
      </div>

      <dl className="mt-7 grid gap-5">
        {rows.map((r, i) => (
          <div key={r.name}>
            <dt className="flex flex-wrap items-baseline justify-between gap-x-4"><span className="font-semibold">{r.name}</span><span className="muted text-sm">{r.note}</span></dt>
            <dd className="mt-2 h-14 rounded-lg bg-ink/10">
              <span className={`flex h-full items-center rounded-lg px-4 font-display text-2xl whitespace-nowrap text-cream ${i ? 'bg-ink' : 'bg-[#80592a]'}`} style={{ width: `${r.share}%` }}>ostaje {money(r.keep)}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-7 grid grid-cols-2 gap-6 rounded-2xl bg-ink p-6 text-cream a4:p-7">
        <p className="text-sm text-sand">Ušteda mjesečno<span className="mt-1 block font-display text-[2.3rem] leading-none whitespace-nowrap text-brass a4:text-6xl">{money(year / 12)}</span></p>
        <p className="text-sm text-sand">Ušteda za godinu<span className="mt-1 block font-display text-[2.3rem] leading-none whitespace-nowrap text-brass a4:text-6xl">{money(year)}</span></p>
        <div className="col-span-2 grid gap-4 border-t line pt-5 a4:grid-cols-[1fr_auto] a4:items-center print:grid-cols-1">
          <p className="text-[15px] leading-relaxed">Svakih 100 € ulaganja vrati se poslije <strong className="text-brass">{Math.ceil(100 / kept)} direktnih narudžbi</strong> od {basket} €.</p>
          <div className="flex items-end gap-4 print:hidden">
            <label className="text-sm text-sand">Ulaganje u sajt, €
              <input inputMode="numeric" value={cost} maxLength={6} onChange={(e) => setCost(e.target.value.replace(/\D/g, ''))} placeholder="Vaš iznos" className="field mt-1 block w-32" />
            </label>
            <p aria-live="polite" className="min-w-28 text-sm text-sand">Vraća se za<span className="block font-display text-2xl leading-[3.1rem] whitespace-nowrap text-cream">{invested > 0 ? payback(Math.ceil(invested / (year / 365))) : '–'}</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
