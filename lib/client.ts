'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { API_BASE, ATRIUM, DRIVERS, IS_DEMO, ZONES } from './config';
import { dayOf } from './hours';
import { ITEM } from './menu';
import type { DriverPos, Order, OrderLine, OrderStatus, Rec, Reservation, SoldOut, SyncReply } from './types';

/**
 * The browser's copy of the orders. Writes land here first, reach other tabs
 * through BroadcastChannel and other phones through /api/sync. In the
 * demo the copy is also kept in localStorage and re-sent whenever the server
 * turns out not to have it.
 */
type State = { recs: Record<string, Rec>; ready: boolean; online: boolean; staff: boolean };
const START: State = { recs: {}, ready: false, online: true, staff: IS_DEMO };

const ROOM_KEY = 'atrium-room-2';
const DATA_KEY = 'atrium-data-2';
const WATCH_KEY = 'atrium-watch';
const DAY = 24 * 60 * 60 * 1000;

let state = START;
let room = '';
let offset = 0;
let started = false;
let serverAt: Record<string, number> = {};
let channel: BroadcastChannel | null = null;
let running: Promise<SyncReply | null> | null = null;
const listeners = new Set<() => void>();

const storage = {
  get(key: string) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {}
  },
};

/** The server's clock, so phones with wrong clocks still agree on what is newer. */
export const now = () => Date.now() + offset;
const random = (length: number) =>
  Array.from(crypto.getRandomValues(new Uint8Array(length)), (b) => 'abcdefghijklmnopqrstuvwxyz234567'[b % 32]).join('');

function update(patch: Partial<State>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

function merge(incoming: Rec[]): boolean {
  let recs = state.recs;
  for (const rec of incoming) if (!recs[rec.key] || recs[rec.key].at < rec.at) recs = { ...recs, [rec.key]: rec };
  if (recs === state.recs) return false;
  update({ recs });
  if (IS_DEMO) storage.set(DATA_KEY, JSON.stringify({ room, recs }));
  return true;
}

function start() {
  if (started) return;
  started = true;
  if (IS_DEMO) {
    const invited = new URLSearchParams(location.search).get('demo');
    const saved = storage.get(ROOM_KEY);
    room = invited && /^[a-z0-9]{16,32}$/.test(invited) ? invited : (saved ?? '');
    try {
      const data = JSON.parse(storage.get(DATA_KEY) ?? 'null') as { room: string; recs: Record<string, Rec> } | null;
      if (data?.room === room) state = { ...state, recs: data.recs };
    } catch {}
    const newest = Math.max(0, ...Object.values(state.recs).map((r) => r.at));
    if (!room || (room !== invited && Date.now() - newest > DAY / 2)) {
      room = random(20);
      state = { ...state, recs: Object.fromEntries(seed(Date.now()).map((r) => [r.key, r])) };
    }
    storage.set(ROOM_KEY, room);
    storage.set(DATA_KEY, JSON.stringify({ room, recs: state.recs }));
  }
  if ('BroadcastChannel' in window) {
    channel = new BroadcastChannel('atrium');
    channel.onmessage = (e: MessageEvent<{ room: string; recs: Rec[] }>) => {
      if (e.data.room === room) merge(e.data.recs);
    };
  }
  update({ ready: IS_DEMO && Object.keys(state.recs).length > 0 });
}

const watched = (): string[] => {
  const linked = new URLSearchParams(location.search).get('k');
  const saved = (storage.get(WATCH_KEY) ?? '').split(',').filter(Boolean);
  return [...new Set([...(linked ? [`o:${linked}`] : []), ...saved])].slice(0, 20);
};

async function exchange(): Promise<SyncReply | null> {
  const push = Object.values(state.recs).filter((r) => r.at > (serverAt[r.key] ?? 0));
  try {
    const response = await fetch(`${API_BASE}/sync`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ room, push, watch: IS_DEMO ? [] : watched() }),
    });
    if (!response.ok) throw new Error(String(response.status));
    const reply = (await response.json()) as SyncReply;
    offset = reply.now - Date.now();
    serverAt = Object.fromEntries(reply.recs.map((r) => [r.key, r.at]));
    if (reply.rejected.length) {
      const recs = { ...state.recs };
      reply.rejected.forEach((r) => delete recs[r.key]);
      update({ recs });
    }
    merge(reply.recs);
    update({ ready: true, online: true, staff: reply.staff });
    return reply;
  } catch {
    update({ ready: true, online: false });
    return null;
  }
}

/** One exchange at a time; a call during one waits for it and then runs its own. */
export function sync(): Promise<SyncReply | null> {
  start();
  const next: Promise<SyncReply | null> = (running ?? Promise.resolve(null)).then(exchange).finally(() => {
    if (running === next) running = null;
  });
  running = next;
  return next;
}

/** Saves a record. Resolves to a rejection reason, or null when it was accepted. */
export async function put(rec: Rec): Promise<string | null> {
  start();
  const stamped = { ...rec, at: Math.max(now(), (state.recs[rec.key]?.at ?? 0) + 1) };
  merge([stamped]);
  channel?.postMessage({ room, recs: [stamped] });
  const reply = await sync();
  if (IS_DEMO) return null;
  return reply ? (reply.rejected.find((r) => r.key === rec.key)?.reason ?? null) : 'offline';
}

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

/** Live state, refreshed every `every` ms while the tab is visible. */
export function useRoom(every: number) {
  useEffect(() => {
    void sync();
    const tick = () => {
      if (!document.hidden && !running) void sync();
    };
    const timer = setInterval(tick, every);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [every]);
  const snapshot = useSyncExternalStore(subscribe, () => state, () => START);
  const all = Object.values(snapshot.recs);
  return {
    ...snapshot,
    orders: all.filter((r): r is Order => r.key.startsWith('o:')).sort((a, b) => b.created - a.created),
    reservations: all.filter((r): r is Reservation => r.key.startsWith('r:')).sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)),
    soldOut: new Set(all.filter((r) => r.key.startsWith('m:') && (r as SoldOut).off).map((r) => r.key.slice(2))),
    drivers: Object.fromEntries(all.filter((r) => r.key.startsWith('d:')).map((r) => [r.key.slice(2), r as DriverPos])) as Record<string, DriverPos | undefined>,
  };
}

/** Re-renders on a timer, for clocks and moving markers. Null until mounted. */
export function useNow(every: number): number | null {
  const [value, set] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => set(now());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, every);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [every]);
  return value;
}

export const linkTo = (path: string) => {
  start();
  return `${location.origin}${path}${IS_DEMO ? `?demo=${room}` : ''}`;
};
export const trackingLink = (order: Order) =>
  IS_DEMO ? linkTo(`/pracenje/${order.code}`) : `${location.origin}/pracenje/${order.code}?k=${order.key.slice(2)}`;

export const setStatus = (order: Order, status: OrderStatus, more: Partial<Order> = {}) =>
  put({ ...order, ...more, status, times: { ...order.times, [status]: now() } });

/** Plays a courier ride on every screen that is watching this order. */
export async function rideDemo(order: Order, ms = 75_000) {
  const driver = order.driver ?? DRIVERS[0].id;
  void put({ key: `d:${driver}`, at: 0, order: order.key, sim: { start: now(), ms } });
  await setStatus(order, 'onway', { driver });
}

export async function placeOrder(input: Omit<Order, 'key' | 'at' | 'code' | 'created' | 'status' | 'times'>) {
  start();
  const taken = new Set(Object.values(state.recs).map((r) => ('code' in r ? r.code : '')));
  let code = '';
  do code = `ATR-${100 + Math.floor(Math.random() * 900)}`;
  while (taken.has(code));
  const order: Order = { ...input, key: `o:${random(24)}`, at: 0, code, created: now(), status: 'received', times: { received: now() } };
  if (!IS_DEMO) storage.set(WATCH_KEY, [order.key, ...watched()].slice(0, 10).join(','));
  return { order, error: await put(order) };
}

export const placeReservation = (input: Omit<Reservation, 'key' | 'at' | 'created' | 'status'>) =>
  put({ ...input, key: `r:${random(24)}`, at: 0, created: now(), status: 'new' });

export async function login(pin: string): Promise<boolean> {
  const response = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pin }),
  }).catch(() => null);
  if (!response?.ok) return false;
  await sync();
  return true;
}

/* Sample data, so that the panel is never empty when the owner opens it. */
function seed(t: number): Rec[] {
  const min = 60_000;
  const lines = (...list: [string, number, string?][]): OrderLine[] =>
    list.map(([id, qty, note]) => ({ id, qty, note, price: ITEM.get(id)?.price ?? 0 }));
  const order = (n: number, ago: number, status: OrderStatus, l: OrderLine[], more: Partial<Order>): Order => {
    const zone = ZONES.find((z) => z.id === more.zone) ?? ZONES[0];
    const flow: OrderStatus[] = ['received', 'preparing', 'ready', 'picked', 'onway', 'delivered'];
    const steps = flow.slice(0, flow.indexOf(status) + 1);
    const created = t - ago * min;
    return {
      key: `o:demo-order-${n}`, at: t - 5000, code: `ATR-${n}`, created, kind: 'delivery', lines: l,
      total: l.reduce((s, x) => s + x.price * x.qty, 0), name: '', phone: '', address: '', zone: zone.id,
      lat: zone.lat, lng: zone.lng, note: '', pay: 'cash', status,
      times: Object.fromEntries(steps.map((s, i) => [s, created + Math.round((ago * min * 0.8 * i) / Math.max(1, steps.length - 1))])),
      ...more,
    };
  };
  const reservation = (n: number, inDays: number, time: string, more: Partial<Reservation>): Reservation => ({
    key: `r:demo-table-${n}`, at: t - 5000, created: t - n * 40 * min, name: '', phone: '067 000 000', date: dayOf(t + inDays * DAY),
    time, guests: 2, area: 'inside', note: '', status: 'new', ...more,
  });
  return [
    order(402, 24, 'onway', lines(['atrium-biftek', 1, 'Medium rare, bez luka'], ['sopska', 1], ['bruskete-paradajz', 1]), {
      name: 'Milena (primjer)', phone: '067 000 001', address: 'Ulica primjera 12, stan 8', zone: 'momisici', driver: 'marko',
    }),
    order(403, 9, 'preparing', lines(['atrium-burger', 2], ['stapici', 1], ['tuborg', 2]), {
      name: 'Stefan (primjer)', phone: '067 000 002', address: 'Ulica primjera 3, ulaz 2', zone: 'blok6', pay: 'card', driver: 'nikola', note: 'Interfon ne radi, pozvati',
    }),
    order(404, 2, 'received', lines(['mix-kobasica', 1], ['capricciosa', 1, 'Dobro zapečena']), {
      name: 'Ana (primjer)', phone: '067 000 003', address: 'Ulica primjera 45', zone: 'blok9',
    }),
    order(399, 95, 'delivered', lines(['losos', 2], ['grcka', 1]), {
      name: 'Luka (primjer)', phone: '067 000 004', address: 'Ulica primjera 7', zone: 'tolosi', pay: 'card', driver: 'marko',
    }),
    { key: 'd:marko', at: t - 5000, order: 'o:demo-order-402', sim: { start: t - 20_000, ms: 150_000 } },
    { key: 'd:nikola', at: t - 5000, order: '', ...ATRIUM },
    reservation(1, 1, '13:00', { name: 'Nikola (primjer)', guests: 8, area: 'private', note: 'Poslovni ručak' }),
    reservation(2, 1, '20:30', { name: 'Ivana (primjer)', guests: 4, area: 'garden' }),
    reservation(3, 3, '19:00', { name: 'Petar (primjer)', guests: 2, status: 'confirmed' }),
  ];
}
