import type { StaticImageData } from 'next/image';

/* Shared by the client offers; styled in offer.css. Laptop and phone frames around real screenshots of the site. Every size is in
   cqw, so a frame scales with whatever width its parent gives it. Plain <img>
   at full resolution: a lazy or resized image prints blank or soft. */

type Shot = { src: StaticImageData; alt: string; className?: string };

const Screen = ({ src, alt }: Omit<Shot, 'className'>) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src.src} width={src.width} height={src.height} alt={alt} className="device-shot" />
);

export function Laptop({ src, alt, address, className = '' }: Shot & { address: string }) {
  return (
    <div className={`device ${className}`}>
      <div className="laptop-lid">
        <div className="laptop-screen">
          <div className="laptop-bar">
            <span className="laptop-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="laptop-address">{address}</span>
          </div>
          <Screen src={src} alt={alt} />
        </div>
      </div>
      <div className="laptop-base" aria-hidden="true" />
    </div>
  );
}

export function Phone({ src, alt, time = '12:40', className = '' }: Shot & { time?: string }) {
  return (
    <div className={`device ${className}`}>
      <div className="phone">
        <div className="phone-screen">
          <div className="phone-status" aria-hidden="true">
            <span>{time}</span><i />
            <svg viewBox="0 0 44 12" fill="currentColor"><path d="M0 8h3v4H0zM4.500 5.500h3V12h-3zM9 3h3v9H9zM13.500 0h3v12h-3z" /><path fillRule="evenodd" d="M24 1.500h15a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H24a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Zm.6 1.500v6h13.800V3z" /><path d="M25.500 4H36v4H25.500zM42 4.500h1.300v3H42z" /></svg>
          </div>
          <Screen src={src} alt={alt} />
        </div>
      </div>
    </div>
  );
}
