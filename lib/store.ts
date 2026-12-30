import type { Rec } from './types';

/**
 * Server-side record store. With Upstash credentials it is a Redis hash per
 * room; without them it is this process's memory, which a serverless host may
 * wipe or split between instances. The demo survives that because every browser
 * keeps its own copy and re-sends whatever the server is missing (client.ts).
 * Live mode refuses to run without Redis.
 */
const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
export const HAS_REDIS = Boolean(url && token);

const DEMO_TTL_S = 24 * 60 * 60;
const MAX_ROOMS = 400;
const MAX_RECS = 250;

async function redis(commands: (string | number)[][]): Promise<unknown[]> {
  const response = await fetch(`${url}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(commands),
    cache: 'no-store',
  });
  if (!response.ok) throw new Error(`redis ${response.status}`);
  const replies = (await response.json()) as { result?: unknown; error?: string }[];
  return replies.map((r) => {
    if (r.error) throw new Error(r.error);
    return r.result;
  });
}

type Room = { recs: Map<string, Rec>; used: number };
const rooms = new Map<string, Room>();

function memoryRoom(id: string): Room {
  const now = Date.now();
  let room = rooms.get(id);
  if (!room || now - room.used > DEMO_TTL_S * 1000) room = { recs: new Map(), used: now };
  room.used = now;
  // Re-inserting keeps the map in least-recently-used order.
  rooms.delete(id);
  rooms.set(id, room);
  if (rooms.size > MAX_ROOMS) rooms.delete(rooms.keys().next().value as string);
  return room;
}

export async function readRoom(id: string): Promise<Map<string, Rec>> {
  if (!HAS_REDIS) return new Map(memoryRoom(id).recs);
  const [flat] = (await redis([['HGETALL', `atrium:${id}`]])) as [string[] | null];
  const recs = new Map<string, Rec>();
  for (let n = 0; flat && n + 1 < flat.length; n += 2) recs.set(flat[n], JSON.parse(flat[n + 1]) as Rec);
  return recs;
}

export async function writeRoom(id: string, changed: Rec[], opts: { expire: boolean; drop?: string[] }) {
  if (!HAS_REDIS) {
    const { recs } = memoryRoom(id);
    for (const rec of changed) if (recs.has(rec.key) || recs.size < MAX_RECS) recs.set(rec.key, rec);
    return;
  }
  const key = `atrium:${id}`;
  const commands: (string | number)[][] = [];
  if (changed.length) commands.push(['HSET', key, ...changed.flatMap((rec) => [rec.key, JSON.stringify(rec)])]);
  if (opts.drop?.length) commands.push(['HDEL', key, ...opts.drop]);
  if (opts.expire && changed.length) commands.push(['EXPIRE', key, DEMO_TTL_S]);
  if (commands.length) await redis(commands);
}
