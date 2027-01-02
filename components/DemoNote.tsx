import { Info } from 'lucide-react';
import { IS_DEMO } from '@/lib/config';
import T from './T';

/** Shown wherever a visitor could think that they are really ordering or booking. */
export default function DemoNote({ className = '' }: { className?: string }) {
  if (!IS_DEMO) return null;
  return (
    <p className={`flex gap-3 rounded-xl border border-brass/40 bg-brass/10 p-3.5 text-[15px] leading-relaxed text-sand ${className}`}>
      <Info aria-hidden="true" className="mt-1 size-4 shrink-0 text-brass" />
      <span>
        <T
          me="Ovo je demo i ne stiže u restoran, zato upiši izmišljene podatke. Kontakt podaci na sajtu su takođe izmišljeni."
          en="This is a demo and does not reach the restaurant, so use made-up details. The contact details on this site are made up too."
        />
      </span>
    </p>
  );
}
