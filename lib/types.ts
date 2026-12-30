export type OrderStatus = 'received' | 'preparing' | 'ready' | 'picked' | 'onway' | 'delivered' | 'cancelled';
export type OrderLine = { id: string; qty: number; note?: string; price: number };

// One flat list of records, each with the time of its last change. Whoever has
// the newer copy wins, which is what lets phones and server instances converge.
type Base = { key: string; at: number };

export type Order = Base & {
  code: string;
  created: number;
  kind: 'delivery' | 'pickup';
  lines: OrderLine[];
  total: number;
  name: string;
  phone: string;
  address: string;
  zone: string;
  lat: number;
  lng: number;
  note: string;
  pay: 'cash' | 'card';
  status: OrderStatus;
  times: Partial<Record<OrderStatus, number>>;
  driver?: string;
};

export type Reservation = Base & {
  created: number;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  area: 'inside' | 'garden' | 'private';
  note: string;
  status: 'new' | 'confirmed' | 'declined';
};

export type SoldOut = Base & { off: boolean };

/** `sim` is a start time and a duration, so every screen animates the ride itself. */
export type DriverPos = Base & { order: string; lat?: number; lng?: number; sim?: { start: number; ms: number } };

export type Rec = Order | Reservation | SoldOut | DriverPos;

export const KEY = /^(?:[or]:[a-z0-9-]{6,40}|m:[a-z0-9-]{2,40}|d:[a-z]{2,20})$/;

export type SyncRequest = { room: string; push: Rec[]; watch: string[] };
export type SyncReply = { now: number; recs: Rec[]; staff: boolean; rejected: { key: string; reason: string }[] };
