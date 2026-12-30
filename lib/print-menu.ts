import { CATEGORIES, MENU, type MenuItem } from './menu';

/** How the menu in lib/menu.ts is laid out on paper. Twelve pages: three folded A3 sheets, stapled. */
type Text = [me: string, en: string];
export type Pick = { cat: string; kinds?: string[]; title?: Text };
/** `wide` runs one section over both columns; `cols` stacks sections in each column. */
export type Block = { wide: Pick } | { cols: [Pick[], Pick[]] };
/** `gap` is the space between rows in mm; it is what evens out how full the pages are. */
export type MenuPage = { theme: Text; blocks: Block[]; gap: number; arches?: boolean; note?: Text };

const only = (cat: string): Pick => ({ cat });

const ADULTS: Text = ['Alkohol ne služimo mlađima od 18 godina.', 'No alcohol for anyone under 18.'];

export const PAGES: MenuPage[] = [
  { theme: ['Jutro', 'Morning'], gap: 4.4, blocks: [{ wide: only('dorucak') }] },
  { theme: ['Iz lepinje i tosta', 'Bread and broth'], gap: 6.6, blocks: [{ wide: only('sendvici') }, { cols: [[only('bruskete')], [only('corbe')]] }] },
  { theme: ['Iz peći', 'From the oven'], gap: 4.8, blocks: [{ wide: only('pizza') }, { wide: only('djeciji') }] },
  { theme: ['Pašta i riža', 'Pasta and rice'], gap: 8, blocks: [{ cols: [[only('paste')], [only('rizota')]] }] },
  { theme: ['Glavni sto', 'The main table'], gap: 4.1, blocks: [{ wide: only('glavno') }] },
  { theme: ['Burgeri, kobasice, tortilje', 'Burgers, sausages, tortillas'], gap: 6, blocks: [{ cols: [[only('burgeri'), only('kobasice')], [{ cat: 'tortilje', title: ['Tortilje i palačinke', 'Tortillas and crêpes'] }]] }] },
  { theme: ['Salate, meze, slatko', 'Salads, meze, sweets'], gap: 8.5, blocks: [{ cols: [[only('salate')], [only('meze'), only('deserti')]] }] },
  {
    theme: ['Kafa i osvježenje', 'Coffee and refreshment'], gap: 4.6,
    blocks: [{ cols: [
      [only('topli'), { cat: 'bezalkoholna', kinds: ['Voda'], title: ['Voda', 'Water'] }],
      [{ cat: 'bezalkoholna', kinds: ['', 'Prirodni sok', 'Energetski napitak'] }],
    ] }],
  },
  { theme: ['Pivo i kokteli', 'Beer and cocktails'], gap: 3.6, blocks: [{ cols: [[only('pivo')], [only('kokteli'), { cat: 'viski', kinds: ['Konjak'], title: ['Konjak', 'Cognac'] }]] }], arches: true, note: ADULTS },
  {
    theme: ['Žestoka pića', 'Spirits'], gap: 3.0,
    blocks: [{ cols: [
      [{ cat: 'viski', kinds: ['Viski'], title: ['Viski', 'Whiskey'] }, { cat: 'zestoka', kinds: ['Votka', 'Džin'], title: ['Votka i džin', 'Vodka and gin'] }],
      [{ cat: 'zestoka', kinds: ['Medna rakija', 'Liker', 'Dižestiv'], title: ['Rakija, likeri, dižestivi', 'Rakija and liqueurs'] }, { cat: 'zestoka', kinds: ['Rum', 'Tekila'], title: ['Rum i tekila', 'Rum and tequila'] }],
    ] }],
    note: ADULTS,
  },
];

/** Subheads for drinks, keyed by the kind each drink carries as its description. */
export const KINDS: Record<string, Text> = {
  'Prirodni sok': ['Prirodni sokovi', 'Fresh juices'],
  'Energetski napitak': ['Energetski napici', 'Energy drinks'],
  'Flaširano pivo': ['Flaširano', 'Bottled'],
  'Točeno pivo': ['Točeno', 'Draught'],
  Viski: ['Viski', 'Whiskey'],
  Konjak: ['Konjak', 'Cognac'],
  'Medna rakija': ['Medna rakija', 'Honey rakija'],
  Votka: ['Votka', 'Vodka'],
  'Džin': ['Džin', 'Gin'],
  Liker: ['Likeri', 'Liqueurs'],
  Tekila: ['Tekila', 'Tequila'],
  'Dižestiv': ['Dižestivi', 'Digestifs'],
  Rum: ['Rum', 'Rum'],
};

export type Row = { item: MenuItem; sizes: { size?: string; price: number }[] };
export type Group = { kind: string; rows: Row[] };

/** Rows of one section, other sizes folded into their dish, drinks grouped by kind. */
export function groupsOf({ cat, kinds }: Pick): Group[] {
  const drinks = CATEGORIES.find((c) => c.id === cat)!.group === 'drinks';
  const groups: Group[] = [];
  for (const item of MENU) {
    if (item.cat !== cat || item.of) continue;
    const kind = drinks ? (item.dme in KINDS || item.dme === 'Voda' ? item.dme : '') : '';
    if (kinds && !kinds.includes(kind)) continue;
    let group = groups.find((g) => g.kind === kind);
    if (!group) groups.push((group = { kind, rows: [] }));
    const sizes = [item, ...MENU.filter((m) => m.of === item.id)].sort((a, b) => a.price - b.price);
    group.rows.push({ item, sizes });
  }
  return groups;
}

// A dish added to a category that no page prints would silently vanish from the paper menu.
const printed = PAGES.flatMap((p) => p.blocks).flatMap((b) => ('wide' in b ? [b.wide] : b.cols.flat())).flatMap(groupsOf).flatMap((g) => g.rows).reduce((n, r) => n + r.sizes.length, 0);
if (printed !== MENU.length) throw new Error(`Print menu holds ${printed} of ${MENU.length} items; check PAGES in lib/print-menu.ts`);
