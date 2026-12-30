import { NextRequest, NextResponse } from 'next/server';
import { clientKey, rateLimit } from '@/lib/rate-limit';
import { COOKIE, valid } from '@/lib/auth';
import { DELIVERY_MIN, IS_DEMO, ZONES } from '@/lib/config';
import { restaurantStatus, servedAt } from '@/lib/hours';
import { CATEGORIES, ITEM } from '@/lib/menu';
import { HAS_REDIS, readRoom, writeRoom } from '@/lib/store';
import { KEY, type DriverPos, type Order, type Rec, type Reservation, type SoldOut, type SyncReply } from '@/lib/types';

const MAX_BODY = 200_000;
const MAX_REC = 6_000;
const DAY = 24 * 60 * 60 * 1000;

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const isRec = (value: unknown): value is Rec => {
  if (typeof value !== 'object' || value === null) return false;
  const { key, at } = value as Record<string, unknown>;
  return typeof key === 'string' && KEY.test(key) && typeof at === 'number' && Number.isFinite(at) && JSON.stringify(value).length < MAX_REC;
};

/** A guest's order, rebuilt from the menu so that neither price nor status can be sent in. */
function guestOrder(raw: Order, recs: Map<string, Rec>, now: number): Order | string {
  const lines: Order['lines'] = [];
  for (const line of Array.isArray(raw.lines) ? raw.lines.slice(0, 40) : []) {
    const item = ITEM.get(String(line?.id));
    const qty = Math.floor(Number(line?.qty));
    if (!item || !(qty >= 1 && qty <= 20)) return 'invalid';
    if ((recs.get(`m:${item.id}`) as SoldOut | undefined)?.off) return 'soldout';
    if (item.here) return 'here';
    if (!servedAt(new Date(now), CATEGORIES.find((c) => c.id === item.cat)?.until)) return 'breakfast';
    lines.push({ id: item.id, qty, price: item.price, note: text(line.note, 140) || undefined });
  }
  const zone = ZONES.find((z) => z.id === raw.zone) ?? ZONES[0];
  const kind = raw.kind === 'pickup' ? 'pickup' : 'delivery';
  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const name = text(raw.name, 80);
  const phone = text(raw.phone, 30);
  const address = text(raw.address, 160);
  if (!lines.length || !name || phone.replace(/\D/g, '').length < 6) return 'invalid';
  if (kind === 'delivery' && (!address || total < DELIVERY_MIN)) return 'invalid';
  if (!restaurantStatus(new Date(now)).kitchen) return 'closed';
  const near = Math.abs(raw.lat - zone.lat) < 0.06 && Math.abs(raw.lng - zone.lng) < 0.08;
  return {
    key: raw.key,
    at: Math.max(now, raw.at),
    code: /^ATR-\d{3}$/.test(raw.code) ? raw.code : 'ATR-000',
    created: now,
    kind, lines, total, name, phone, address,
    zone: zone.id,
    lat: near ? raw.lat : zone.lat,
    lng: near ? raw.lng : zone.lng,
    note: text(raw.note, 300),
    pay: raw.pay === 'card' ? 'card' : 'cash',
    status: 'received',
    times: { received: now },
  };
}

function guestReservation(raw: Reservation, now: number): Reservation | string {
  const name = text(raw.name, 80);
  const phone = text(raw.phone, 30);
  const guests = Math.floor(Number(raw.guests));
  if (!name || phone.replace(/\D/g, '').length < 6 || !(guests >= 1 && guests <= 60)) return 'invalid';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw.date) || !/^\d{2}:\d{2}$/.test(raw.time)) return 'invalid';
  return {
    key: raw.key,
    at: Math.max(now, raw.at),
    created: now,
    name, phone, guests,
    date: raw.date,
    time: raw.time,
    area: raw.area === 'garden' || raw.area === 'private' ? raw.area : 'inside',
    note: text(raw.note, 300),
    status: 'new',
  };
}

export async function POST(req: NextRequest) {
  const fail = (status: number) => NextResponse.json({ error: status }, { status });
  if (!IS_DEMO && !HAS_REDIS) return fail(503);

  const raw = await req.text();
  if (raw.length > MAX_BODY) return fail(413);
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return fail(400);
  }
  const room = IS_DEMO ? body?.room : 'live';
  if (typeof room !== 'string' || (IS_DEMO && !/^[a-z0-9]{16,32}$/.test(room))) return fail(400);

  const push = (Array.isArray(body.push) ? body.push : []).filter(isRec).slice(0, 250);
  const watch = new Set((Array.isArray(body.watch) ? body.watch : []).slice(0, 20).map(String));
  const staff = IS_DEMO || valid(req.cookies.get(COOKIE)?.value);
  const now = Date.now();
  const rejected: SyncReply['rejected'] = [];

  if (!rateLimit('atrium-sync', clientKey(req), 400, 60_000).ok) return fail(429);

  try {
    const recs = await readRoom(IS_DEMO ? `demo:${room}` : 'live');
    const changed: Rec[] = [];
    for (const rec of push) {
      const current = recs.get(rec.key);
      if (current && current.at >= rec.at) continue;
      let next: Rec | string = rec;
      if (!staff) {
        // Guests may add an order or a reservation. They can never change one.
        if (current) next = 'exists';
        else if (!rateLimit('atrium-order', clientKey(req), 6, 10 * 60 * 1000).ok) next = 'busy';
        else if (rec.key.startsWith('o:')) next = guestOrder(rec as Order, recs, now);
        else if (rec.key.startsWith('r:')) next = guestReservation(rec as Reservation, now);
        else next = 'invalid';
      }
      if (typeof next === 'string') rejected.push({ key: rec.key, reason: next });
      else {
        recs.set(next.key, next);
        changed.push(next);
      }
    }

    // Personal data is not kept past 30 days.
    const drop = IS_DEMO ? [] : [...recs.values()].filter((r) => 'created' in r && now - r.created > 30 * DAY).map((r) => r.key);
    if (changed.length || (staff && drop.length)) await writeRoom(IS_DEMO ? `demo:${room}` : 'live', changed, { expire: IS_DEMO, drop });
    drop.forEach((key) => recs.delete(key));

    let visible = [...recs.values()];
    if (!staff) {
      // An order's key is an unguessable id, so knowing it is the permission to see it.
      const mine = visible.filter((r): r is Order => r.key.startsWith('o:') && watch.has(r.key));
      const riding = new Set(mine.filter((o) => o.status === 'picked' || o.status === 'onway').map((o) => o.key));
      visible = visible.filter(
        (r) => r.key.startsWith('m:') || watch.has(r.key) || (r.key.startsWith('d:') && riding.has((r as DriverPos).order)),
      );
    } else if (!IS_DEMO) {
      visible = visible.filter((r) => !r.key.startsWith('o:') || now - (r as Order).created < 1.5 * DAY);
    }

    const reply: SyncReply = { now, recs: visible, staff, rejected };
    return NextResponse.json(reply, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('atrium sync', error);
    return fail(502);
  }
}
