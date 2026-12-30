import type { Order, OrderStatus } from '@/lib/types';
import type { Lang } from '@/lib/lang';
import { ITEM } from '@/lib/menu';

export const STATUS: Record<OrderStatus, [string, string]> = {
  received: ['Nova', 'New'],
  preparing: ['U pripremi', 'Preparing'],
  ready: ['Spremno', 'Ready'],
  picked: ['Preuzeo vozač', 'Picked up'],
  onway: ['Na putu', 'On the way'],
  delivered: ['Dostavljeno', 'Delivered'],
  cancelled: ['Otkazano', 'Cancelled'],
};

export const isActive = (o: Order) => o.status !== 'delivered' && o.status !== 'cancelled';
export const itemName = (id: string, lang: Lang) => ITEM.get(id)?.[lang] ?? id;
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
