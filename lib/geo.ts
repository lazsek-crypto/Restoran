import { ATRIUM } from './config';
import type { DriverPos, Order } from './types';

export type Point = { lat: number; lng: number };

/** A demo route with street-like turns. It is a drawing, not real navigation. */
export function demoRoute(to: Point): Point[] {
  const at = (x: number, y: number): Point => ({
    lat: ATRIUM.lat + (to.lat - ATRIUM.lat) * y,
    lng: ATRIUM.lng + (to.lng - ATRIUM.lng) * x,
  });
  return [ATRIUM, at(0.08, 0.3), at(0.42, 0.36), at(0.5, 0.68), at(0.86, 0.74), to];
}

export function distance(a: Point, b: Point): number {
  const k = Math.PI / 180;
  const x = (b.lng - a.lng) * k * Math.cos(((a.lat + b.lat) / 2) * k);
  return Math.hypot(x, (b.lat - a.lat) * k) * 6371000;
}

export function along(route: Point[], t: number): Point {
  const lengths = route.slice(1).map((p, i) => distance(route[i], p));
  let left = Math.min(1, Math.max(0, t)) * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i]) {
      const f = lengths[i] ? left / lengths[i] : 0;
      const [a, b] = [route[i], route[i + 1]];
      return { lat: a.lat + (b.lat - a.lat) * f, lng: a.lng + (b.lng - a.lng) * f };
    }
    left -= lengths[i];
  }
  return route[route.length - 1];
}

const RIDE_MIN = 12;

/** Where the courier is and roughly how many minutes are left. */
export function courier(order: Order, pos: DriverPos | undefined, now: number): { point: Point; minutes: number; sim: boolean } | null {
  if (order.status !== 'picked' && order.status !== 'onway') return null;
  if (pos?.order === order.key) {
    if (pos.sim) {
      const t = Math.min(1, Math.max(0, (now - pos.sim.start) / pos.sim.ms));
      return { point: along(demoRoute(order), t), minutes: Math.ceil(RIDE_MIN * (1 - t)), sim: true };
    }
    if (pos.lat !== undefined && pos.lng !== undefined) {
      const point = { lat: pos.lat, lng: pos.lng };
      return { point, minutes: Math.max(1, Math.round((distance(point, order) * 1.35) / 400)), sim: false };
    }
  }
  return null;
}
