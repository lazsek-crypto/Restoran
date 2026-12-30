/**
 * Contact details, prices of delivery and the switch from demo to real orders.
 *
 * Demo (default): every visitor gets a private sandbox, nothing reaches the
 * restaurant, and the pages stay out of Google. Live needs all of these env
 * vars, then a redeploy:
 *   NEXT_PUBLIC_RESTORAN_LIVE=1
 *   RESTORAN_ADMIN_PIN          at least 6 characters
 *   KV_REST_API_URL, KV_REST_API_TOKEN   (free Upstash Redis from Vercel's marketplace)
 */
export const IS_DEMO = process.env.NEXT_PUBLIC_RESTORAN_LIVE !== '1';

// Server-side only: the browser uses location.origin. Vercel fills in the
// project's production domain at build time, so the address follows whatever
// domain is connected there after the next deploy.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = host ? `https://${host}` : 'https://atriumgastrobar.me';
export const API_BASE = '/api';

export const PHONE = '067 129 020';
// Published at the client's request before the domain was bought (30 Dec 2026).
export const EMAIL = 'kontakt@atriumgastrobar.me';
export const PHONE_HREF = 'tel:+38267129020';
export const WHATSAPP = 'https://wa.me/38267129020';
export const VIBER = 'viber://chat?number=%2B38267129020';
export const STREET = 'Sava Čelebića 32/36';
export const CITY = '81000 Podgorica';
export const FACEBOOK = 'https://www.facebook.com/atriumpg/?locale=sr_RS';
export const INSTAGRAM = 'https://www.instagram.com/p/C4jKl7hIeZ7/?hl=en';

// The restaurant's own Google Maps pin. The coordinates in the brief
// (42.4446, 19.2377) land about 650 m south of it.
export const ATRIUM = { lat: 42.4504, lng: 19.2365 };
export const REVIEWS_URL = 'https://www.google.com/maps?cid=4874229311511253136';
export const MAP_EMBED_URL = 'https://www.google.com/maps?cid=4874229311511253136&output=embed';
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${ATRIUM.lat},${ATRIUM.lng}`;

export const RATING = '4.6';
export const REVIEW_COUNT = 85;

/** Delivery is free, from this order value up. Cents. */
export const DELIVERY_MIN = 1500;
/** Glovo's published delivery fee for Montenegro (sell.glovoapp.com/me/sr/services/pricing, read 30 Dec 2026). */
export const APP_COMMISSION = 0.3;
export const DEMO_PIN = '1234';

export const DRIVERS = [
  { id: 'marko', name: 'Marko' },
  { id: 'nikola', name: 'Nikola' },
] as const;

/** Neighbourhood centres, good for an approximate pin without paid geocoding. */
export const ZONES = [
  { id: 'blok9', name: 'Blok 9', lat: 42.4478, lng: 19.2392 },
  { id: 'blok6', name: 'Blok 6', lat: 42.4489, lng: 19.2447 },
  { id: 'blok5', name: 'Blok 5', lat: 42.4437, lng: 19.2418 },
  { id: 'tolosi', name: 'Tološi', lat: 42.4562, lng: 19.2251 },
  { id: 'city', name: 'City kvart', lat: 42.4384, lng: 19.2379 },
  { id: 'momisici', name: 'Momišići', lat: 42.4523, lng: 19.2545 },
  { id: 'preko', name: 'Preko Morače', lat: 42.4437, lng: 19.2506 },
  { id: 'centar', name: 'Centar', lat: 42.4411, lng: 19.2628 },
] as const;

export const euro = (cents: number) => `${(cents / 100).toFixed(2).replace('.', ',')} €`;
