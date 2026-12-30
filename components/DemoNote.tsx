import { Info } from 'lucide-react';
import { IS_DEMO, PHONE, PHONE_HREF } from '@/lib/config';
import T from './T';

/** Shown wherever a visitor could think that they are really ordering or booking. */
export default function DemoNote({ className = '' }: { className?: string }) {
  if (!IS_DEMO) return null;
  const phone = <a href={PHONE_HREF} className="font-semibold whitespace-nowrap text-cream underline underline-offset-4">{PHONE}</a>;
  return (
    <p className={`flex gap-3 rounded-xl border border-brass/40 bg-brass/10 p-3.5 text-[15px] leading-relaxed text-sand ${className}`}>
      <Info aria-hidden="true" className="mt-1 size-4 shrink-0 text-brass" />
      <span>
        <T
          me={<>Ovo je demo i ne stiže u restoran, zato upiši izmišljene podatke. Za pravu narudžbu ili sto pozovi {phone}.</>}
          en={<>This is a demo and does not reach the restaurant, so use made-up details. For a real order or table call {phone}.</>}
        />
      </span>
    </p>
  );
}
