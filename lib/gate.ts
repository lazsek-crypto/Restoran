/**
 * One shared password in front of the whole site, set as SITE_PASSWORD on
 * Vercel. This repository is public, so the password must never be written here.
 * Without it the site stays locked; SITE_PASSWORD=off opens it to everyone.
 *
 * Web Crypto, because the middleware runs on the edge.
 */
export const GATE_COOKIE = 'atrium_ulaz';
export const GATE_DAYS = 30;

const password = () => process.env.SITE_PASSWORD?.trim() ?? '';
export const gateOpen = () => password() === 'off' || (!password() && process.env.NODE_ENV === 'development');

const text = new TextEncoder();
const key = (usage: KeyUsage) => crypto.subtle.importKey('raw', text.encode(password()), { name: 'HMAC', hash: 'SHA-256' }, false, [usage]);
const hex = (bytes: ArrayBuffer) => Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');

/** Compares digests, so the time it takes says nothing about the password. */
export async function gatePasswordMatches(given: string): Promise<boolean> {
  if (!password()) return false;
  const digest = async (value: string) => hex(await crypto.subtle.digest('SHA-256', text.encode(value)));
  return (await digest(given.trim())) === (await digest(password()));
}

/** Signed with the password itself: changing it signs everyone out. */
export async function issueGate(): Promise<string> {
  const expires = String(Date.now() + GATE_DAYS * 24 * 60 * 60 * 1000);
  return `${expires}.${hex(await crypto.subtle.sign('HMAC', await key('sign'), text.encode(expires)))}`;
}

export async function gateValid(cookie: string | undefined): Promise<boolean> {
  const [expires, mac] = (cookie ?? '').split('.');
  if (!password() || !(Number(expires) > Date.now()) || !/^[0-9a-f]{64}$/.test(mac ?? '')) return false;
  const bytes = Uint8Array.from(mac.match(/../g)!, (pair) => parseInt(pair, 16));
  return crypto.subtle.verify('HMAC', await key('verify'), bytes, text.encode(expires));
}
