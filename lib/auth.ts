import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const COOKIE = 'atrium_staff';
const DAY = 24 * 60 * 60 * 1000;

const pin = () => process.env.RESTORAN_ADMIN_PIN ?? '';
export const pinReady = () => pin().length >= 6;

const digest = (value: string) => createHash('sha256').update(value).digest();
export const pinMatches = (given: string) => pinReady() && timingSafeEqual(digest(given), digest(pin()));

const sign = (expires: string) =>
  createHmac('sha256', `${pin()}:${process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN ?? ''}`).update(expires).digest('hex');

export function issue(): string {
  const expires = String(Date.now() + 30 * DAY);
  return `${expires}.${sign(expires)}`;
}

export function valid(cookie: string | undefined): boolean {
  const [expires, mac] = (cookie ?? '').split('.');
  if (!pinReady() || !expires || !mac || Number(expires) < Date.now()) return false;
  return timingSafeEqual(digest(mac), digest(sign(expires)));
}
