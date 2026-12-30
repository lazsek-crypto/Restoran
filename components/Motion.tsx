'use client';

import { useEffect } from 'react';

const WAKE_EVENTS = ['scroll', 'pointermove', 'touchstart', 'keydown'] as const;

/**
 * Page motion. The server HTML is complete and visible; GSAP is fetched on the
 * visitor's first interaction and only touches blocks still below the screen,
 * so it can delay neither the first paint nor anything already being read.
 */
export default function Motion() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>('.spot');
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - box.left}px`);
      card.style.setProperty('--my', `${e.clientY - box.top}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    const stopSpot = () => window.removeEventListener('pointermove', onMove);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return stopSpot;

    let cancelled = false;
    let revert = () => {};
    const sleep = () => WAKE_EVENTS.forEach((name) => window.removeEventListener(name, wake));

    async function wake() {
      sleep();
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const context = gsap.context(() => {
        const below = gsap.utils
          .toArray<HTMLElement>('[data-rise]')
          .filter((el) => el.getBoundingClientRect().top > window.innerHeight);
        gsap.set(below, { y: 44, opacity: 0 });
        ScrollTrigger.batch(below, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.08, clearProps: 'transform,opacity' }),
        });
        gsap.to('[data-drift]', {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true },
        });
      });
      revert = () => context.revert();
    }

    WAKE_EVENTS.forEach((name) => window.addEventListener(name, wake, { passive: true }));
    return () => {
      cancelled = true;
      stopSpot();
      sleep();
      revert();
    };
  }, []);

  return null;
}
