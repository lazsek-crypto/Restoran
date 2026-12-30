'use client';

import { useSyncExternalStore } from 'react';

export type CartLine = { id: string; qty: number; note?: string };

const KEY = 'atrium-cart-2';
const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();
let lines: CartLine[] | null = null;

function read(): CartLine[] {
  if (lines) return lines;
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    lines = Array.isArray(saved) ? saved.filter((l) => typeof l?.id === 'string' && l.qty > 0) : [];
  } catch {
    lines = [];
  }
  return lines;
}

function write(next: CartLine[]) {
  lines = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

export function addToCart(id: string, by = 1) {
  const now = read();
  const found = now.find((l) => l.id === id);
  write(
    found
      ? now.map((l) => (l === found ? { ...l, qty: Math.min(20, l.qty + by) } : l)).filter((l) => l.qty > 0)
      : by > 0
        ? [...now, { id, qty: by }]
        : now,
  );
}
export const noteInCart = (id: string, note: string) => write(read().map((l) => (l.id === id ? { ...l, note } : l)));
export const clearCart = () => write([]);

const subscribe = (notify: () => void) => {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    lines = null;
    notify();
  };
  listeners.add(notify);
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(notify);
    window.removeEventListener('storage', onStorage);
  };
};

export const useCart = () => useSyncExternalStore(subscribe, read, () => EMPTY);
