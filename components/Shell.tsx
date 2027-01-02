import { CalendarDays, Facebook, Instagram, Menu, Phone, UtensilsCrossed } from 'lucide-react';
import { CITY, EMAIL, FACEBOOK, INSTAGRAM, IS_DEMO, PHONE, PHONE_HREF, STREET, VIBER, WHATSAPP } from '@/lib/config';
import { LangToggle, OpenStatus } from './Bits';
import T from './T';
import Wordmark from './Wordmark';

// Plain <a> links on purpose: next/link would prefetch the ordering app and its
// data into the home page.

const NAV = [
  [`/meni`, 'Digitalni meni', 'Menu'],
  [`/#dostava`, 'Dostava', 'Delivery'],
  [`/#ambijent`, 'Ambijent', 'Space'],
  [`/#privatna-sala`, 'Privatna sala', 'Private room'],
  [`/#kontakt`, 'Kontakt', 'Contact'],
] as const;

const external = { target: '_blank', rel: 'noopener noreferrer' };

function Social({ className = '' }: { className?: string }) {
  const icon = 'grid h-11 w-10 place-items-center text-sand sm:w-11 transition-colors hover:text-brass';
  return (
    <span className={`flex ${className}`}>
      <a href={INSTAGRAM} {...external} aria-label="Instagram" className={icon}><Instagram aria-hidden="true" className="size-5" /></a>
      <a href={FACEBOOK} {...external} aria-label="Facebook" className={icon}><Facebook aria-hidden="true" className="size-5" /></a>
    </span>
  );
}

export function Header() {
  return (
    <>
      <p className="bg-brass px-4 py-1.5 text-center text-[13px] leading-snug font-semibold text-ink">
        <T me="Demo prijedlog. Ovo nije zvanični sajt restorana." en="Demo proposal. This is not the restaurant's official website." />
      </p>
      <div className="border-b rule bg-ink text-[13px] text-sand">
        <div className="shell flex min-h-11 items-center justify-between gap-2 sm:gap-6">
          <span className="hidden sm:block">{STREET}, Podgorica</span>
          <OpenStatus />
          <span className="flex items-center gap-3">
            <span className="hidden font-mono md:block">07:00–00:00</span>
            <Social className="-mr-3 max-[355px]:hidden" />
          </span>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b rule bg-ink/80 backdrop-blur-xl">
        <div className="shell flex min-h-[4.5rem] items-center gap-4 lg:gap-8">
          <a href="/" className="mr-auto"><Wordmark className="w-32 sm:w-36" /></a>
          <nav aria-label="Atrium" className="hidden items-center gap-1 lg:flex">
            {NAV.map(([href, me, en]) => (
              <a key={href} href={href} className="inline-flex min-h-11 items-center px-3 text-[15px] text-sand transition-colors hover:text-cream"><T me={me} en={en} /></a>
            ))}
          </nav>
          <LangToggle />
          <a href={`/meni`} className="btn btn-brass btn-small hidden sm:inline-flex"><T me="Naruči" en="Order" /></a>
          <details className="group relative lg:hidden">
            <summary className="grid size-11 list-none place-items-center rounded-full border border-cream/25 [&::-webkit-details-marker]:hidden">
              <Menu aria-hidden="true" className="size-5" />
              <span className="sr-only"><T me="Navigacija" en="Navigation" /></span>
            </summary>
            <nav aria-label="Atrium" className="panel absolute top-14 right-0 grid w-64 p-2 shadow-2xl shadow-black/70">
              {NAV.map(([href, me, en]) => (
                <a key={href} href={href} className="flex min-h-12 items-center rounded-xl px-4 hover:bg-ash"><T me={me} en={en} /></a>
              ))}
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}

export function MobileBar() {
  const item = 'flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[13px] font-medium';
  return (
    <nav aria-label="Brze akcije" className="fixed inset-x-0 bottom-0 z-40 flex border-t rule bg-ink/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
      <a href={`/meni`} className={`${item} text-brass`}><UtensilsCrossed aria-hidden="true" className="size-5" /><T me="Meni i dostava" en="Menu & delivery" /></a>
      <a href={PHONE_HREF} className={item}><Phone aria-hidden="true" className="size-5" /><T me="Pozovi" en="Call" /></a>
      <a href={`/#rezervacije`} className={item}><CalendarDays aria-hidden="true" className="size-5" /><T me="Rezerviši" en="Book" /></a>
    </nav>
  );
}

export function Footer() {
  const link = 'inline-flex min-h-11 items-center text-sand transition-colors hover:text-cream';
  return (
    <footer className="border-t rule pt-16 pb-28 lg:pb-12">
      <div className="shell">
        <Wordmark className="w-full max-w-3xl" sub={false} />
        <div className="mt-14 grid grid-cols-2 gap-10 lg:grid-cols-4">
          <address className="col-span-2 sm:col-span-1 leading-relaxed text-sand not-italic">
            {STREET}<br />{CITY}<br />
            <a href={PHONE_HREF} className={`${link} font-mono text-cream`}>{PHONE}</a><br />
            <a href={`mailto:${EMAIL}`} className={`${link} break-all`}>{EMAIL}</a>
          </address>
          <nav aria-label="Stranice" className="grid content-start">
            {NAV.map(([href, me, en]) => <a key={href} href={href} className={link}><T me={me} en={en} /></a>)}
          </nav>
          <div className="grid content-start">
            <a href={INSTAGRAM} {...external} className={`${link} gap-2.5`}><Instagram aria-hidden="true" className="size-5" />Instagram</a>
            <a href={FACEBOOK} {...external} className={`${link} gap-2.5`}><Facebook aria-hidden="true" className="size-5" />Facebook</a>
            <a href={WHATSAPP} {...external} className={link}>WhatsApp</a>
            <a href={VIBER} className={link}>Viber</a>
          </div>
          {IS_DEMO && (
            <div className="panel col-span-2 p-5 sm:col-span-1">
              <p className="font-semibold"><T me="Atrium digitalni sistem" en="Atrium digital system" /></p>
              <p className="mt-1 text-[15px] text-sand"><T me="Demo pristup, sve je slobodno za isprobavanje." en="Demo access, try everything." /></p>
              <div className="mt-3 grid text-[15px]">
                <a href={`/meni?sto=5`} className={link}><T me="Meni za sto (QR kod)" en="Table menu (QR code)" /></a>
                <a href={`/admin`} className={link}><T me="Panel restorana, PIN 1234" en="Restaurant panel, PIN 1234" /></a>
                <a href={`/vozac`} className={link}><T me="Ekran za vozača" en="Driver screen" /></a>
                <a href={`/pracenje/primjer`} className={link}><T me="Primjer praćenja uživo" en="Live tracking example" /></a>
              </div>
            </div>
          )}
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t rule pt-6 text-[15px] text-sand">
          <p><T me="Demo prijedlog sajta. Nije zvanični sajt restorana Atrium Gastro Bar, a kontakt podaci su izmišljeni." en="Website proposal. Not the official site of Atrium Gastro Bar, and the contact details are made up." /></p>
        </div>
      </div>
    </footer>
  );
}
