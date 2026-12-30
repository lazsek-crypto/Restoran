'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ATRIUM } from '@/lib/config';
import type { Point } from '@/lib/geo';

export type MapPoint = Point & { id: string; label: string; kind: 'home' | 'car' };
type Props = { points: MapPoint[]; routes?: Point[][]; className?: string; label: string };

// divIcon takes HTML and labels can hold a guest's name, so the pin is built as
// an element and the text goes in as text.
function icon(label: string, kind: MapPoint['kind'] | 'atrium') {
  const pin = document.createElement('div');
  pin.className = `pin ${kind === 'home' ? 'pin-home' : kind === 'car' ? 'pin-car' : ''}`;
  pin.textContent = label;
  return L.divIcon({ html: pin, className: kind === 'car' ? 'car' : '', iconSize: [0, 0] });
}

/**
 * Leaflet with OpenStreetMap's own tiles: free, no key, attribution required.
 * If tiles cannot load, the pins and the route stay visible over a plain grid.
 */
export default function LiveMap({ points, routes = [], className = '', label }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const markers = useRef(new Map<string, { marker: L.Marker; label: string }>());
  const lines = useRef<L.Polyline[]>([]);
  const framed = useRef('');

  useEffect(() => {
    const known = markers.current;
    const created = L.map(box.current!, { zoomControl: false, scrollWheelZoom: false }).setView([ATRIUM.lat, ATRIUM.lng], 14);
    created.attributionControl.setPrefix(false);
    L.control.zoom({ position: 'topright' }).addTo(created);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(created);
    L.marker([ATRIUM.lat, ATRIUM.lng], { icon: icon('Atrium', 'atrium'), keyboard: false }).addTo(created);
    map.current = created;
    return () => {
      created.remove();
      map.current = null;
      known.clear();
      lines.current = [];
      framed.current = '';
    };
  }, []);

  useEffect(() => {
    const m = map.current;
    if (!m) return;
    const ids = new Set(points.map((p) => p.id));
    markers.current.forEach(({ marker }, id) => {
      if (ids.has(id)) return;
      marker.remove();
      markers.current.delete(id);
    });
    for (const p of points) {
      const known = markers.current.get(p.id);
      if (known) {
        known.marker.setLatLng([p.lat, p.lng]);
        if (known.label !== p.label) {
          known.marker.setIcon(icon(p.label, p.kind));
          known.label = p.label;
        }
      } else {
        const marker = L.marker([p.lat, p.lng], { icon: icon(p.label, p.kind), keyboard: false }).addTo(m);
        markers.current.set(p.id, { marker, label: p.label });
      }
    }
    // Frame the destinations once per set, not on every step of the courier.
    const homes = points.filter((p) => p.kind === 'home');
    const key = homes.map((p) => p.id).join();
    if (key !== framed.current) {
      framed.current = key;
      lines.current.forEach((line) => line.remove());
      lines.current = routes.map((r) => L.polyline(r.map((p) => [p.lat, p.lng]), { color: '#c8a26a', weight: 4, opacity: 0.85 }).addTo(m));
      m.fitBounds(L.latLngBounds([[ATRIUM.lat, ATRIUM.lng], ...homes.map((p): [number, number] => [p.lat, p.lng])]), { padding: [56, 56], maxZoom: 16 });
    }
  }, [points, routes]);

  return <div ref={box} role="region" aria-label={label} className={`atrium-map ${className}`} />;
}
