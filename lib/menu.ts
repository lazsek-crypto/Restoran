export type Tag = 'vege' | 'hot' | 'chef';
export type PhotoName =
  | 'hero' | 'basta' | 'enterijer' | 'privatna-sala' | 'vece' | 'bar' | 'atrium-burger' | 'prosciutto'
  | 'sendvic' | 'knedle' | 'taljata' | 'quattro-stagioni' | 'brancin' | 'engleski' | 'piletina-sampinjoni' | 'tuborg'
  | 'tortilja' | 'potaz' | 'meza' | 'bruskete' | 'mix-kobasica' | 'piletina-kari' | 'tiramisu' | 'rizoto'
  | 'fit' | 'biftek-ulje' | 'palacinke' | 'piletina-punjena' | 'losos' | 'pizza-atrium' | 'tomato' | 'souffle'
  | 'stapici' | 'arrabbiata'
  // Free stock photos, one per dish id
  | 'stock-margherita' | 'stock-diavolo' | 'stock-quattro-formaggi' | 'stock-beer-pizza' | 'stock-capricciosa' | 'stock-vegetariana'
  | 'stock-funghi' | 'stock-pizza-curetina' | 'stock-atrium-pizza-govedja' | 'stock-sendvic-prsuta' | 'stock-sendvic-kulen' | 'stock-sendvic-curetina'
  | 'stock-klub' | 'stock-tost-sunka' | 'stock-tost-kulen' | 'stock-popeci' | 'stock-azijska' | 'stock-piletina-zar'
  | 'stock-piletina-kikiriki' | 'stock-biftek-zar' | 'stock-ramstek-zar' | 'stock-atrium-biftek' | 'stock-medaljoni' | 'stock-pasta-sir'
  | 'stock-classic-burger' | 'stock-teleca-corba' | 'stock-carbonara' | 'stock-amatriciana' | 'stock-seafood-pasta' | 'stock-atrium-pasta'
  | 'stock-chicken-pesto' | 'stock-formaggi-pasta' | 'stock-vegetarian-pasta' | 'stock-rizoto-more' | 'stock-rizoto-piletina' | 'stock-tortilja-piletina'
  | 'stock-tortilja-biftek' | 'stock-tortilja-povrce' | 'stock-cezar' | 'stock-grcka' | 'stock-mijesana' | 'stock-capreze'
  | 'stock-tuna-salata' | 'stock-bruskete-paradajz' | 'stock-plata-sireva' | 'stock-sladoled' | 'stock-cheesecake' | 'stock-pita-jabuka'
  | 'stock-slatke-krem' | 'stock-kuvana-kafa' | 'stock-espresso' | 'stock-macchiato' | 'stock-cappuccino' | 'stock-caffe-latte'
  | 'stock-ice-coffee' | 'stock-topla-cokolada' | 'stock-caj' | 'stock-limunada' | 'stock-cijedjena-pomorandza' | 'stock-aperol-spritz'
  | 'stock-margarita' | 'stock-mojito' | 'stock-negroni' | 'stock-cosmopolitan';

export type MenuItem = {
  id: string;
  cat: string;
  me: string;
  en: string;
  dme: string;
  den: string;
  price: number; // cents
  size?: string;
  /** Another size of this dish. It is sold on its own but shown in that dish's row. */
  of?: string;
  /** Poured to order (draught beer, cocktails, spirits), so never delivered or packed for pickup. */
  here?: boolean;
  tags: Tag[];
  /** Drink suggestion, [me, en]. */
  pair?: [string, string];
  photo?: PhotoName;
};

/** In the order of the printed menu. `until` is the hour, Podgorica time, when serving ends. */
export const CATEGORIES: { id: string; me: string; en: string; group: 'food' | 'drinks'; until?: number; alcohol?: boolean }[] = [
  { id: 'dorucak', me: 'Doručak', en: 'Breakfast', group: 'food', until: 13 },
  { id: 'sendvici', me: 'Sendviči', en: 'Sandwiches', group: 'food' },
  { id: 'pizza', me: 'Pizza', en: 'Pizza', group: 'food' },
  { id: 'corbe', me: 'Čorbe', en: 'Soups', group: 'food' },
  { id: 'djeciji', me: 'Dječiji meni', en: 'For children', group: 'food' },
  { id: 'glavno', me: 'Glavna jela', en: 'Mains', group: 'food' },
  { id: 'burgeri', me: 'Burgeri', en: 'Burgers', group: 'food' },
  { id: 'kobasice', me: 'Kobasice', en: 'Sausages', group: 'food' },
  { id: 'paste', me: 'Pašte', en: 'Pasta', group: 'food' },
  { id: 'rizota', me: 'Rižota', en: 'Risotto', group: 'food' },
  { id: 'tortilje', me: 'Tortilje i slane palačinke', en: 'Tortillas and savoury crêpes', group: 'food' },
  { id: 'salate', me: 'Salate', en: 'Salads', group: 'food' },
  { id: 'bruskete', me: 'Brusketi', en: 'Bruschetta', group: 'food' },
  { id: 'meze', me: 'Meze', en: 'Meze', group: 'food' },
  { id: 'deserti', me: 'Deserti', en: 'Desserts', group: 'food' },
  { id: 'topli', me: 'Topli napici', en: 'Hot drinks', group: 'drinks' },
  { id: 'bezalkoholna', me: 'Bezalkoholna pića', en: 'Soft drinks', group: 'drinks' },
  { id: 'pivo', me: 'Piva i cideri', en: 'Beers and ciders', group: 'drinks', alcohol: true },
  { id: 'kokteli', me: 'Kokteli', en: 'Cocktails', group: 'drinks', alcohol: true },
  { id: 'viski', me: 'Viski i konjak', en: 'Whiskey and cognac', group: 'drinks', alcohol: true },
  { id: 'zestoka', me: 'Žestoka pića', en: 'Spirits and liqueurs', group: 'drinks', alcohol: true },
];

const RED: [string, string] = ['suvo crveno vino', 'a dry red wine'];
const WHITE: [string, string] = ['svježe bijelo vino', 'a crisp white wine'];
const BEER: [string, string] = ['hladan Tuborg', 'a cold Tuborg'];

type Extra = Pick<MenuItem, 'size' | 'of' | 'here' | 'pair' | 'photo'>;
const i = (id: string, cat: string, price: number, me: string, en: string, dme: string, den: string, tags: Tag[] = [], extra: Extra = {}): MenuItem =>
  ({ id, cat, price, me, en, dme, den, tags, ...extra });

// Names, ingredients, weights and prices from the restaurant's printed menu,
// December 2026; drinks from its digital menu, same date. Wines, side dishes and
// most rakijas were not supplied. Volumes corrected by guess: the bottled
// Erdinger ("0.03l"), Jameson ("3.2l"), Margarita and Martini Rosso (two each).
export const MENU: MenuItem[] = [
  i('omlet-povrce', 'dorucak', 460, 'Omlet sa povrćem', 'Vegetable omelette', 'Jaja, paprika, tikvice, šampinjoni, sir, paradajz, pavlaka, zelena salata', 'Eggs, peppers, courgette, mushrooms, cheese, tomato, sour cream, lettuce', ['vege'], { size: '350 g' }),
  i('omlet-sunka', 'dorucak', 490, 'Omlet šunka', 'Ham omelette', 'Jaja, šunka, paradajz, pavlaka, zelena salata', 'Eggs, ham, tomato, sour cream, lettuce', [], { size: '400 g' }),
  i('omlet-slanina', 'dorucak', 490, 'Omlet slanina', 'Bacon omelette', 'Jaja, slanina, paradajz, pavlaka, zelena salata', 'Eggs, bacon, tomato, sour cream, lettuce', [], { size: '350 g' }),
  i('omlet-sir', 'dorucak', 490, 'Omlet sa sirom', 'Cheese omelette', 'Jaja, sir, paradajz, pavlaka, zelena salata', 'Eggs, cheese, tomato, sour cream, lettuce', ['vege'], { size: '350 g' }),
  i('omlet-prsuta', 'dorucak', 550, 'Omlet pršuta', 'Prosciutto omelette', 'Jaja, pršuta, sir, paradajz, pavlaka, zelena salata', 'Eggs, prosciutto, cheese, tomato, sour cream, lettuce', [], { size: '350 g' }),
  i('omlet-sendvic', 'dorucak', 550, 'Omlet sendvič', 'Omelette sandwich', 'Domaća lepinja, jaja, pančeta, trapist, zelena salata, paradajz, kisela pavlaka, pomfrit, sos', 'Homemade flatbread, eggs, pancetta, trappist cheese, lettuce, tomato, sour cream, fries, sauce', [], { size: '650 g' }),
  i('omlet-govedja', 'dorucak', 640, 'Omlet sa goveđom pršutom', 'Beef prosciutto omelette', 'Jaja, goveđa pršuta, sir, paradajz, pavlaka, zelena salata', 'Eggs, beef prosciutto, cheese, tomato, sour cream, lettuce', [], { size: '350 g' }),
  i('omlet-curetina', 'dorucak', 690, 'Omlet sa ćuretinom', 'Turkey omelette', 'Jaja, ćuretina (prsa), pavlaka, zelena salata', 'Eggs, turkey breast, sour cream, lettuce', [], { size: '350 g' }),
  i('jaja-sunka', 'dorucak', 490, 'Jaja sa šunkom', 'Eggs with ham', 'Jaja, šunka, paradajz, pavlaka, zelena salata', 'Eggs, ham, tomato, sour cream, lettuce', [], { size: '350 g' }),
  i('jaja-slanina', 'dorucak', 490, 'Jaja sa slaninom', 'Eggs with bacon', 'Jaja, slanina, paradajz, pavlaka, zelena salata', 'Eggs, bacon, tomato, sour cream, lettuce', [], { size: '400 g' }),
  i('proteinski', 'dorucak', 560, 'Proteinski doručak', 'Protein breakfast', 'Piletina, jaje, bjelanca, paradajz, pavlaka, zelena salata, tikvice i paprika', 'Chicken, egg, egg whites, tomato, sour cream, lettuce, courgette and peppers', [], { size: '500 g' }),
  i('njeguski-dorucak', 'dorucak', 660, 'Doručak sa njeguškom kobasicom', 'Breakfast with Njeguši sausage', 'Jaja, kobasica, sir, pekarski krompir, sos za kobasice, paradajz, zelena salata', 'Eggs, sausage, cheese, roast potatoes, sausage sauce, tomato, lettuce', [], { size: '600 g' }),
  i('engleski', 'dorucak', 710, 'Engleski doručak', 'English breakfast', 'Jaja, pančeta, kobasica, sir, paradajz, zelena salata, šampinjoni', 'Eggs, pancetta, sausage, cheese, tomato, lettuce, mushrooms', [], { size: '550 g', photo: 'engleski' }),
  i('fit', 'dorucak', 890, 'Fit doručak', 'Fit breakfast', 'Jaja, dimljeni losos, masline, rukola, paprika, čeri, pavlaka, zelena salata, badem i brusnica', 'Eggs, smoked salmon, olives, rocket, peppers, cherry tomatoes, sour cream, lettuce, almonds and cranberries', [], { size: '380 g', photo: 'fit' }),
  i('dorucak-dvoje', 'dorucak', 990, 'Doručak za dvoje', 'Breakfast for two', 'Jaja, kulen, šunka, kobasica, sir, pekarski krompir, paradajz, sos za kobasice, zelena salata', 'Eggs, spicy kulen, ham, sausage, cheese, roast potatoes, tomato, sausage sauce, lettuce', [], { size: '800 g' }),
  i('pancerote', 'dorucak', 480, 'Pancerote', 'Panzerotti', 'Tijesto, trapist, šunka', 'Dough, trappist cheese, ham', [], { size: '400 g' }),
  i('priganice-sir', 'dorucak', 480, 'Priganice sa sirom', 'Priganice with cheese', 'Tijesto, sir', 'Dough, cheese', ['vege'], { size: '300 g' }),
  i('priganice-med', 'dorucak', 490, 'Priganice sa medom', 'Priganice with honey', 'Tijesto, med', 'Dough, honey', ['vege'], { size: '300 g' }),
  i('priganice-krem', 'dorucak', 490, 'Priganice sa kremom', 'Priganice with chocolate cream', 'Tijesto, eurokrem', 'Dough, chocolate-hazelnut cream', ['vege'], { size: '300 g' }),
  i('priganice-nutela', 'dorucak', 510, 'Priganice sa nutelom', 'Priganice with Nutella', 'Tijesto, nutela', 'Dough, Nutella', ['vege'], { size: '300 g' }),
  i('pohovani-sunka', 'dorucak', 550, 'Pohovani tost sendvič sa šunkom', 'Fried toast sandwich with ham', 'Jaje, tost, sir, šunka, pomfrit, crveni sos, pavlaka', 'Egg, toast, cheese, ham, fries, red sauce, sour cream', [], { size: '500 g' }),
  i('pohovani-kulen', 'dorucak', 650, 'Pohovani tost sendvič sa kulenom', 'Fried toast sandwich with kulen', 'Jaje, tost, sir, kulen, pomfrit, crveni sos, pavlaka', 'Egg, toast, cheese, spicy kulen, fries, red sauce, sour cream', [], { size: '500 g' }),
  i('pohovani-prsuta', 'dorucak', 670, 'Pohovani tost sendvič sa pršutom', 'Fried toast sandwich with prosciutto', 'Jaje, tost, sir, pršuta, pomfrit, crveni sos, pavlaka', 'Egg, toast, cheese, prosciutto, fries, red sauce, sour cream', [], { size: '500 g' }),
  i('pohovani-govedja', 'dorucak', 730, 'Pohovani tost sendvič sa goveđom pršutom', 'Fried toast sandwich with beef prosciutto', 'Jaje, tost, sir, goveđa pršuta, pomfrit, crveni sos, pavlaka', 'Egg, toast, cheese, beef prosciutto, fries, red sauce, sour cream', [], { size: '500 g' }),

  i('sendvic-sunka', 'sendvici', 490, 'Sendvič sa šunkom', 'Ham sandwich', 'Domaća lepinja, šunka, sir, zelena salata, paradajz, crveni sos, pavlaka, pomfrit', 'Homemade flatbread, ham, cheese, lettuce, tomato, red sauce, sour cream, fries', [], { size: '650 g', photo: 'sendvic' }),
  i('sendvic-curetina', 'sendvici', 490, 'Sendvič sa ćuretinom', 'Turkey sandwich', 'Domaća lepinja, ćuretina, sir, zelena salata, pavlaka, paradajz, crveni sos, pomfrit', 'Homemade flatbread, turkey, cheese, lettuce, sour cream, tomato, red sauce, fries', [], { size: '650 g', photo: 'stock-sendvic-curetina' }),
  i('tost-sunka', 'sendvici', 490, 'Tost sendvič sa šunkom', 'Ham toast', 'Šunka, tost, sir, pavlaka, pomfrit, crveni sos', 'Ham, toast, cheese, sour cream, fries, red sauce', [], { size: '500 g', photo: 'stock-tost-sunka' }),
  i('sendvic-kobasica', 'sendvici', 550, 'Sendvič sa kobasicom', 'Sausage sandwich', 'Domaća lepinja, kobasica, sir, zelena salata, pavlaka, crveni sos, pomfrit', 'Homemade flatbread, sausage, cheese, lettuce, sour cream, red sauce, fries', [], { size: '650 g' }),
  i('sendvic-kulen', 'sendvici', 550, 'Sendvič sa kulenom', 'Kulen sandwich', 'Domaća lepinja, kulen, sir, zelena salata, paradajz, pavlaka, crveni sos, pomfrit', 'Homemade flatbread, spicy kulen, cheese, lettuce, tomato, sour cream, red sauce, fries', [], { size: '650 g', photo: 'stock-sendvic-kulen' }),
  i('sendvic-piletina', 'sendvici', 550, 'Sendvič sa piletinom', 'Chicken sandwich', 'Domaća lepinja, piletina, sir, zelena salata, paradajz, pavlaka, crveni sos, pomfrit', 'Homemade flatbread, chicken, cheese, lettuce, tomato, sour cream, red sauce, fries', [], { size: '650 g' }),
  i('sendvic-prsuta', 'sendvici', 580, 'Sendvič sa pršutom', 'Prosciutto sandwich', 'Domaća lepinja, pršuta, sir, zelena salata, paradajz, pavlaka, crveni sos, pomfrit', 'Homemade flatbread, prosciutto, cheese, lettuce, tomato, sour cream, red sauce, fries', [], { size: '650 g', photo: 'stock-sendvic-prsuta' }),
  i('klub', 'sendvici', 580, 'Klub sendvič', 'Club sandwich', 'Domaća lepinja, piletina, jaje, pančeta, zelena salata, paradajz, pavlaka, crveni sos, pomfrit', 'Homemade flatbread, chicken, egg, pancetta, lettuce, tomato, sour cream, red sauce, fries', [], { size: '650 g', photo: 'stock-klub' }),
  i('becki', 'sendvici', 580, 'Bečki sendvič', 'Viennese sandwich', 'Domaća lepinja, pohovano pileće meso, sir, kisjeli krastavac, majonez, crveni sos, pomfrit', 'Homemade flatbread, breaded chicken, cheese, pickles, mayonnaise, red sauce, fries', [], { size: '650 g' }),
  i('tost-kulen', 'sendvici', 670, 'Tost sendvič kulen', 'Kulen toast', 'Kulen, tost, sir, pavlaka, pomfrit, crveni sos', 'Spicy kulen, toast, cheese, sour cream, fries, red sauce', [], { size: '500 g', photo: 'stock-tost-kulen' }),
  i('sendvic-tuna', 'sendvici', 690, 'Sendvič sa tunjevinom', 'Tuna sandwich', 'Domaća lepinja, tunjevina, sir, zelena salata, paradajz, crveni sos, pavlaka, pomfrit', 'Homemade flatbread, tuna, cheese, lettuce, tomato, red sauce, sour cream, fries', [], { size: '650 g' }),
  i('tost-prsuta', 'sendvici', 690, 'Tost sendvič pršuta', 'Prosciutto toast', 'Pršuta, tost, sir, pavlaka, pomfrit, crveni sos', 'Prosciutto, toast, cheese, sour cream, fries, red sauce', [], { size: '500 g' }),
  i('tost-govedja', 'sendvici', 750, 'Tost sendvič goveđa pršuta', 'Beef prosciutto toast', 'Goveđa pršuta, tost, sir, pavlaka, pomfrit, crveni sos', 'Beef prosciutto, toast, cheese, sour cream, fries, red sauce', [], { size: '500 g' }),

  i('margherita', 'pizza', 590, 'Margherita', 'Margherita', 'Tijesto, pelat, sir, origano', 'Dough, peeled tomatoes, cheese, oregano', ['vege'], { size: '33 cm', photo: 'stock-margherita' }),
  i('margherita-mala', 'pizza', 440, 'Margherita, mala', 'Margherita, small', 'Tijesto, pelat, sir, origano', 'Dough, peeled tomatoes, cheese, oregano', ['vege'], { size: '25 cm', of: 'margherita' }),
  i('funghi', 'pizza', 640, 'Funghi', 'Funghi', 'Tijesto, pelat, sir, šampinjoni, origano', 'Dough, peeled tomatoes, cheese, mushrooms, oregano', ['vege'], { size: '33 cm', photo: 'stock-funghi' }),
  i('funghi-mala', 'pizza', 440, 'Funghi, mala', 'Funghi, small', 'Tijesto, pelat, sir, šampinjoni, origano', 'Dough, peeled tomatoes, cheese, mushrooms, oregano', ['vege'], { size: '25 cm', of: 'funghi' }),
  i('capricciosa', 'pizza', 640, 'Capricciosa', 'Capricciosa', 'Tijesto, pelat, šunka, šampinjoni, sir, origano', 'Dough, peeled tomatoes, ham, mushrooms, cheese, oregano', [], { size: '33 cm', photo: 'stock-capricciosa' }),
  i('capricciosa-mala', 'pizza', 480, 'Capricciosa, mala', 'Capricciosa, small', 'Tijesto, pelat, šunka, šampinjoni, sir, origano', 'Dough, peeled tomatoes, ham, mushrooms, cheese, oregano', [], { size: '25 cm', of: 'capricciosa' }),
  i('capricciosa-gigant', 'pizza', 1180, 'Capricciosa, gigant', 'Capricciosa, giant', 'Tijesto, pelat, šunka, šampinjoni, sir, origano', 'Dough, peeled tomatoes, ham, mushrooms, cheese, oregano', [], { size: '48 cm', of: 'capricciosa' }),
  i('diavolo', 'pizza', 690, 'Diavolo', 'Diavolo', 'Tijesto, pelat, sir, kulen, šampinjoni, origano, feferoni', 'Dough, peeled tomatoes, cheese, spicy kulen, mushrooms, oregano, hot peppers', ['hot'], { size: '33 cm', photo: 'stock-diavolo' }),
  i('diavolo-mala', 'pizza', 490, 'Diavolo, mala', 'Diavolo, small', 'Tijesto, pelat, sir, kulen, šampinjoni, origano, feferoni', 'Dough, peeled tomatoes, cheese, spicy kulen, mushrooms, oregano, hot peppers', ['hot'], { size: '25 cm', of: 'diavolo' }),
  i('vegetariana', 'pizza', 690, 'Vegetariana', 'Vegetariana', 'Tijesto, pelat, sir, masline, origano', 'Dough, peeled tomatoes, cheese, olives, oregano', ['vege'], { size: '33 cm', photo: 'stock-vegetariana' }),
  i('quattro-stagioni', 'pizza', 740, 'Quattro stagioni', 'Quattro stagioni', 'Tijesto, pelat, pršuta, kulen, jaje, sir, pančeta, origano', 'Dough, peeled tomatoes, prosciutto, spicy kulen, egg, cheese, pancetta, oregano', [], { size: '33 cm', photo: 'quattro-stagioni' }),
  i('prosciutto', 'pizza', 740, 'Prosciutto', 'Prosciutto', 'Tijesto, pelat, pršuta, rukola, sir, masline, origano', 'Dough, peeled tomatoes, prosciutto, rocket, cheese, olives, oregano', [], { size: '33 cm', photo: 'prosciutto' }),
  i('piroska', 'pizza', 740, 'Piroška', 'Piroška', 'Tijesto, pelat, sir, pavlaka, šunka, šampinjoni', 'Dough, peeled tomatoes, cheese, sour cream, ham, mushrooms', [], { size: '33 cm' }),
  i('bianco', 'pizza', 760, 'Bianco', 'Bianco', 'Tijesto, šunka, jaje, šampinjoni, pavlaka, sir, origano', 'Dough, ham, egg, mushrooms, sour cream, cheese, oregano', [], { size: '33 cm' }),
  i('quattro-formaggi', 'pizza', 790, 'Quattro formaggi', 'Quattro formaggi', 'Tijesto, pelat, gorgonzola, mocarela, trapist, parmezan', 'Dough, peeled tomatoes, gorgonzola, mozzarella, trappist cheese, parmesan', ['vege'], { size: '33 cm', photo: 'stock-quattro-formaggi' }),
  i('quattro-formaggi-gigant', 'pizza', 1380, 'Quattro formaggi, gigant', 'Quattro formaggi, giant', 'Tijesto, pelat, gorgonzola, mocarela, trapist, parmezan', 'Dough, peeled tomatoes, gorgonzola, mozzarella, trappist cheese, parmesan', ['vege'], { size: '48 cm', of: 'quattro-formaggi' }),
  i('beer-pizza', 'pizza', 790, 'Beer pizza', 'Beer pizza', 'Tijesto, pelat, kobasica, sir, senf, luk, origano', 'Dough, peeled tomatoes, sausage, cheese, mustard, onion, oregano', [], { size: '33 cm', photo: 'stock-beer-pizza' }),
  i('beer-pizza-gigant', 'pizza', 1450, 'Beer pizza, gigant', 'Beer pizza, giant', 'Tijesto, pelat, kobasica, sir, senf, luk, origano', 'Dough, peeled tomatoes, sausage, cheese, mustard, onion, oregano', [], { size: '48 cm', of: 'beer-pizza' }),
  i('pizza-tuna', 'pizza', 790, 'Pizza sa tunjevinom', 'Tuna pizza', 'Tijesto, pelat, sir, origano, masline, tunjevina', 'Dough, peeled tomatoes, cheese, oregano, olives, tuna', [], { size: '33 cm' }),
  i('pork-pizza', 'pizza', 820, 'Pork pizza', 'Pork pizza', 'Tijesto, pavlaka, hamburška slanina, pančeta, čeri, masline', 'Dough, sour cream, smoked bacon, pancetta, cherry tomatoes, olives', [], { size: '33 cm' }),
  i('atrium-pizza', 'pizza', 820, 'Atrium pizza', 'Atrium pizza', 'Tijesto, pelat, pršuta, goveđi pršut, čeri, sir, rukola, origano', 'Dough, peeled tomatoes, prosciutto, beef prosciutto, cherry tomatoes, cheese, rocket, oregano', ['chef'], { size: '33 cm', photo: 'pizza-atrium' }),
  i('atrium-pizza-govedja', 'pizza', 890, 'Atrium pizza sa goveđom pršutom', 'Atrium pizza with beef prosciutto', 'Tijesto, pelat, goveđa pršuta, gorgonzola, čeri, rukola, parmezan, origano', 'Dough, peeled tomatoes, beef prosciutto, gorgonzola, cherry tomatoes, rocket, parmesan, oregano', ['chef'], { size: '33 cm', photo: 'stock-atrium-pizza-govedja' }),
  i('pizza-curetina', 'pizza', 990, 'Pizza sa ćuretinom', 'Turkey pizza', 'Tijesto, pelat, ćuretina, trapist, origano, rukola, parmezan', 'Dough, peeled tomatoes, turkey, trappist cheese, oregano, rocket, parmesan', [], { size: '33 cm', photo: 'stock-pizza-curetina' }),

  i('tomato-corba', 'corbe', 300, 'Tomato čorba', 'Tomato soup', 'Paradajz, začini', 'Tomato, spices', ['vege'], { size: '250 ml', photo: 'tomato' }),
  i('potaz', 'corbe', 320, 'Potaž od brokolija i spanaća', 'Broccoli and spinach soup', 'Brokoli, spanać, začini', 'Broccoli, spinach, spices', ['vege'], { size: '250 ml', photo: 'potaz' }),
  i('teleca-corba', 'corbe', 350, 'Teleća čorba', 'Veal soup', 'Teletina, začini, celer, luk, šargarepa', 'Veal, spices, celery, onion, carrot', [], { size: '250 ml', photo: 'stock-teleca-corba' }),

  i('medaljoni', 'djeciji', 490, 'Pileći medaljoni', 'Chicken medallions', 'Piletina, pomfrit, kečap', 'Chicken, fries, ketchup', [], { size: '310 g', photo: 'stock-medaljoni' }),
  i('pasta-sir', 'djeciji', 490, 'Pašta sa sirom', 'Pasta with cheese', 'Pene, mocarela, trapist i neutralna pavlaka', 'Penne, mozzarella, trappist cheese and cream', ['vege'], { size: '310 g', photo: 'stock-pasta-sir' }),

  i('azijska', 'glavno', 690, 'Azijska piletina', 'Asian chicken', 'Piletina, soja sos, povrće, med, začini, riža, susam', 'Chicken, soy sauce, vegetables, honey, spices, rice, sesame', [], { size: '450 g', photo: 'stock-azijska' }),
  i('stapici', 'glavno', 780, 'Pileći štapići sa susamom', 'Sesame chicken strips', 'Piletina, susam, pomfrit, začini, sos, prezla', 'Chicken, sesame, fries, spices, sauce, breadcrumbs', [], { size: '500 g', photo: 'stapici' }),
  i('piletina-zar', 'glavno', 790, 'Piletina na žaru', 'Grilled chicken', 'Piletina, začini, pekarski krompir', 'Chicken, spices, roast potatoes', [], { size: '400 g', photo: 'stock-piletina-zar' }),
  i('piletina-kari', 'glavno', 880, 'Piletina u kari sosu', 'Chicken in curry sauce', 'Piletina, kari sos, začini, pekarski krompir, neutralna pavlaka', 'Chicken, curry sauce, spices, roast potatoes, cream', [], { size: '450 g', photo: 'piletina-kari' }),
  i('piletina-kikiriki', 'glavno', 880, 'Piletina u kikiriki sosu', 'Chicken in peanut sauce', 'Piletina, kikiriki, pekarski krompir, začini, neutralna pavlaka', 'Chicken, peanuts, roast potatoes, spices, cream', [], { size: '450 g', photo: 'stock-piletina-kikiriki' }),
  i('piletina-pesto', 'glavno', 880, 'Piletina pesto Genovese', 'Chicken pesto Genovese', 'Piletina, pesto, pekarski krompir, začini, neutralna pavlaka', 'Chicken, pesto, roast potatoes, spices, cream', [], { size: '450 g' }),
  i('piletina-sampinjoni', 'glavno', 880, 'Piletina u sosu od šampinjona', 'Chicken in mushroom sauce', 'Piletina, šampinjoni, začini, pekarski krompir, neutralna pavlaka', 'Chicken, mushrooms, spices, roast potatoes, cream', [], { size: '450 g', photo: 'piletina-sampinjoni' }),
  i('piletina-spanac', 'glavno', 880, 'Piletina u sosu od spanaća', 'Chicken in spinach sauce', 'Piletina, spanać, pekarski krompir, začini, neutralna pavlaka', 'Chicken, spinach, roast potatoes, spices, cream', [], { size: '450 g' }),
  i('piletina-gorgonzola', 'glavno', 980, 'Piletina u gorgonzola sosu', 'Chicken in gorgonzola sauce', 'Piletina, gorgonzola, začini, pekarski krompir, neutralna pavlaka', 'Chicken, gorgonzola, spices, roast potatoes, cream', [], { size: '450 g' }),
  i('piletina-vrganji', 'glavno', 980, 'Piletina u sosu od vrganja', 'Chicken in porcini sauce', 'Piletina, vrganji, pekarski krompir, začini, neutralna pavlaka', 'Chicken, porcini, roast potatoes, spices, cream', [], { size: '450 g' }),
  i('piletina-punjena', 'glavno', 1190, 'Piletina punjena mocarelom i pršutom', 'Chicken stuffed with mozzarella and prosciutto', 'Piletina, mocarela, pršuta, začini, pekarski krompir, gorgonzola sos', 'Chicken, mozzarella, prosciutto, spices, roast potatoes, gorgonzola sauce', [], { size: '550 g', photo: 'piletina-punjena' }),
  i('popeci', 'glavno', 1190, 'Popeci', 'Popeci', 'Svinjski file, sir, pršuta, jaja, brašno, tartar sos', 'Pork fillet, cheese, prosciutto, eggs, flour, tartare sauce', [], { size: '850 g', photo: 'stock-popeci' }),
  i('popeci-mali', 'glavno', 950, 'Popeci, mali', 'Popeci, small', 'Svinjski file, sir, pršuta, jaja, brašno, tartar sos', 'Pork fillet, cheese, prosciutto, eggs, flour, tartare sauce', [], { size: '650 g', of: 'popeci' }),
  i('ramstek-zar', 'glavno', 1810, 'Teleći ramstek na žaru', 'Grilled veal rump steak', 'Teleće meso, povrće, začini, pekarski krompir', 'Veal, vegetables, spices, roast potatoes', [], { size: '550 g', pair: RED, photo: 'stock-ramstek-zar' }),
  i('ramstek-sampinjoni', 'glavno', 1910, 'Teleći ramstek u sosu od šampinjona', 'Veal rump steak in mushroom sauce', 'Teleće meso, šampinjoni, povrće, začini, pekarski krompir, neutralna pavlaka', 'Veal, mushrooms, vegetables, spices, roast potatoes, cream', [], { size: '550 g', pair: RED }),
  i('ramstek-vrganji', 'glavno', 2090, 'Teleći ramstek u sosu od vrganja', 'Veal rump steak in porcini sauce', 'Teleće meso, vrganji, povrće, začini, pekarski krompir, neutralna pavlaka', 'Veal, porcini, vegetables, spices, roast potatoes, cream', [], { size: '550 g', pair: RED }),
  i('ramstek-punjen', 'glavno', 2190, 'Teleći ramstek punjen mocarelom i pršutom', 'Veal rump steak stuffed with mozzarella and prosciutto', 'Teleće meso, mocarela, pršuta, povrće, začini, pekarski krompir, gorgonzola sos', 'Veal, mozzarella, prosciutto, vegetables, spices, roast potatoes, gorgonzola sauce', [], { size: '550 g', pair: RED }),
  i('straccetti', 'glavno', 2340, 'Straccetti', 'Straccetti', 'Biftek, tikvica, kapar, čeri, riža, parmezan, rukola', 'Beef fillet, courgette, capers, cherry tomatoes, rice, parmesan, rocket', [], { size: '550 g', pair: RED }),
  i('biftek-zar', 'glavno', 2340, 'Biftek na žaru', 'Grilled beef fillet', 'Biftek, povrće, začini, pekarski krompir', 'Beef fillet, vegetables, spices, roast potatoes', [], { size: '550 g', pair: RED, photo: 'stock-biftek-zar' }),
  i('taljata', 'glavno', 2390, 'Biftek taljata sa parmezanom i rukolom', 'Beef tagliata with parmesan and rocket', 'Biftek, čeri, riža, parmezan, rukola, začini', 'Beef fillet, cherry tomatoes, rice, parmesan, rocket, spices', [], { size: '550 g', pair: RED, photo: 'taljata' }),
  i('biftek-ulje', 'glavno', 2400, 'Biftek u ulju', 'Beef fillet in oil', 'Biftek, povrće, aromatično ulje, pekarski krompir', 'Beef fillet, vegetables, aromatic oil, roast potatoes', [], { size: '550 g', pair: RED, photo: 'biftek-ulje' }),
  i('atrium-biftek', 'glavno', 2490, 'Atrium biftek', 'Atrium beef fillet', 'Biftek, mocarela, badem, začini, povrće, pekarski krompir, neutralna pavlaka, soja sos', 'Beef fillet, mozzarella, almonds, spices, vegetables, roast potatoes, cream, soy sauce', ['chef'], { size: '600 g', pair: RED, photo: 'stock-atrium-biftek' }),
  i('brancin', 'glavno', 1490, 'Brancin', 'Sea bass', 'Brancin, grilovano povrće, marinada, limun, začini', 'Sea bass, grilled vegetables, marinade, lemon, spices', [], { size: '400 g', pair: WHITE, photo: 'brancin' }),
  i('losos', 'glavno', 1990, 'Losos', 'Salmon', 'Losos file, začini, grilovano povrće, marinada, limun', 'Salmon fillet, spices, grilled vegetables, marinade, lemon', [], { size: '450 g', pair: WHITE, photo: 'losos' }),

  i('classic-burger', 'burgeri', 760, 'Classic burger', 'Classic burger', 'Juneće meso, burger sos, zelena salata, paradajz, kečap, pomfrit', 'Beef, burger sauce, lettuce, tomato, ketchup, fries', [], { size: '550 g', photo: 'stock-classic-burger' }),
  i('atrium-burger', 'burgeri', 860, 'Atrium burger', 'Atrium burger', 'Juneće meso, sos, pančeta, zelena salata, paradajz, kečap, pekarski krompir, sir', 'Beef, sauce, pancetta, lettuce, tomato, ketchup, roast potatoes, cheese', ['chef'], { size: '600 g', pair: BEER, photo: 'atrium-burger' }),
  i('double-burger', 'burgeri', 1290, 'Double burger', 'Double burger', 'Juneće meso, burger sos, pekarski krompir, pančeta, jaje, zelena salata, paradajz, kečap, sir', 'Beef, burger sauce, roast potatoes, pancetta, egg, lettuce, tomato, ketchup, cheese', [], { size: '700 g', pair: BEER, photo: 'hero' }),

  i('domaca-teleca', 'kobasice', 960, 'Domaća teleća kobasica', 'Homemade veal sausage', 'Domaća kobasica, sos za kobasice, pekarski krompir, začini, luk', 'Homemade sausage, sausage sauce, roast potatoes, spices, onion', [], { size: '500 g' }),
  i('njeguska-kobasica', 'kobasice', 980, 'Njeguška kobasica', 'Njeguši sausage', 'Njeguška kobasica, pekarski krompir, začini, sos za kobasice, luk', 'Njeguši sausage, roast potatoes, spices, sausage sauce, onion', [], { size: '450 g' }),
  i('austrijska-ljuta', 'kobasice', 1390, 'Austrijska ljuta kobasica', 'Austrian hot sausage', 'Kasekrainer kobasica, začini, pekarski krompir, sos za kobasice, luk, sir', 'Käsekrainer sausage, spices, roast potatoes, sausage sauce, onion, cheese', ['hot'], { size: '560 g' }),
  i('austrijska-blaga', 'kobasice', 1390, 'Austrijska blaga kobasica', 'Austrian mild sausage', 'Kasekrainer kobasica, začini, pekarski krompir, sos za kobasice, luk, sir', 'Käsekrainer sausage, spices, roast potatoes, sausage sauce, onion, cheese', [], { size: '560 g' }),
  i('mix-kobasica', 'kobasice', 1980, 'Mix kobasica', 'Mixed sausages', 'Njeguška kobasica, kasekrainer kobasica, teleća kobasica, pekarski krompir, crni luk, sos za kobasice', 'Njeguši sausage, Käsekrainer sausage, veal sausage, roast potatoes, onion, sausage sauce', [], { size: '1,2 kg', pair: BEER, photo: 'mix-kobasica' }),
  i('austrijske-dvoje', 'kobasice', 2390, 'Austrijske kobasice za dvoje', 'Austrian sausages for two', 'Kasekrainer kobasica, pekarski krompir, začini, sos za kobasice, crni luk', 'Käsekrainer sausage, roast potatoes, spices, sausage sauce, onion', [], { size: '950 g', pair: BEER }),

  i('chicken-pesto', 'paste', 590, 'Chicken pesto', 'Chicken pesto', 'Pene, piletina, šampinjoni, parmezan, pesto, neutralna pavlaka', 'Penne, chicken, mushrooms, parmesan, pesto, cream', [], { size: '350 g', photo: 'stock-chicken-pesto' }),
  i('vegetarian-pasta', 'paste', 640, 'Vegetarian pašta', 'Vegetarian pasta', 'Pene, povrće, pelat, začini, parmezan', 'Penne, vegetables, peeled tomatoes, spices, parmesan', ['vege'], { size: '300 g', photo: 'stock-vegetarian-pasta' }),
  i('broccoli-pasta', 'paste', 650, 'Broccoli pašta', 'Broccoli pasta', 'Pene, brokoli, piletina, gorgonzola, začini, spanać, neutralna pavlaka, parmezan', 'Penne, broccoli, chicken, gorgonzola, spices, spinach, cream, parmesan', [], { size: '350 g' }),
  i('arrabbiata', 'paste', 660, 'Arrabbiata pašta', 'Pasta arrabbiata', 'Pene, parmezan, pelat, kulen, začini, paprika, čeri', 'Penne, parmesan, peeled tomatoes, spicy kulen, spices, peppers, cherry tomatoes', ['hot'], { size: '300 g', photo: 'arrabbiata' }),
  i('carbonara', 'paste', 690, 'Carbonara pašta', 'Pasta carbonara', 'Pene, pančeta, parmezan, jaja, začini, neutralna pavlaka', 'Penne, pancetta, parmesan, eggs, spices, cream', [], { size: '350 g', photo: 'stock-carbonara' }),
  i('tuna-pasta', 'paste', 790, 'Tuna pašta', 'Tuna pasta', 'Pene, tunjevina, masline, čeri, pelat, parmezan, začini', 'Penne, tuna, olives, cherry tomatoes, peeled tomatoes, parmesan, spices', [], { size: '300 g' }),
  i('amatriciana', 'paste', 820, 'Amatriciana pašta', 'Pasta amatriciana', 'Pene, pelat, slanina, parmezan, začini, luk', 'Penne, peeled tomatoes, bacon, parmesan, spices, onion', [], { size: '300 g', photo: 'stock-amatriciana' }),
  i('formaggi-pasta', 'paste', 880, 'Quattro formaggi pašta', 'Four cheese pasta', 'Pene, trapist, gorgonzola, mocarela, parmezan, začini, neutralna pavlaka', 'Penne, trappist cheese, gorgonzola, mozzarella, parmesan, spices, cream', ['vege'], { size: '300 g', photo: 'stock-formaggi-pasta' }),
  i('seafood-pasta', 'paste', 970, 'Seafood pašta', 'Seafood pasta', 'Pene, plodovi mora, začini, pelat, parmezan', 'Penne, seafood, spices, peeled tomatoes, parmesan', [], { size: '350 g', pair: WHITE, photo: 'stock-seafood-pasta' }),
  i('atrium-pasta', 'paste', 1190, 'Atrium pašta', 'Atrium pasta', 'Pene, biftek, šampinjoni, parmezan, začini, neutralna pavlaka, čeri, ulje od tartufa', 'Penne, beef fillet, mushrooms, parmesan, spices, cream, cherry tomatoes, truffle oil', ['chef'], { size: '350 g', pair: RED, photo: 'stock-atrium-pasta' }),

  i('rizoto-povrce', 'rizota', 630, 'Rižoto sa povrćem', 'Vegetable risotto', 'Riža, pelat, povrće, začini, parmezan', 'Rice, peeled tomatoes, vegetables, spices, parmesan', ['vege'], { size: '350 g', photo: 'rizoto' }),
  i('rizoto-piletina', 'rizota', 790, 'Rižoto sa povrćem i piletinom', 'Vegetable and chicken risotto', 'Riža, piletina, povrće, začini, neutralna pavlaka, parmezan', 'Rice, chicken, vegetables, spices, cream, parmesan', [], { size: '350 g', photo: 'stock-rizoto-piletina' }),
  i('rizoto-more', 'rizota', 970, 'Rižoto sa plodovima mora', 'Seafood risotto', 'Riža, plodovi mora, začini, pelat, parmezan', 'Rice, seafood, spices, peeled tomatoes, parmesan', [], { size: '350 g', pair: WHITE, photo: 'stock-rizoto-more' }),
  i('crni-rizoto', 'rizota', 990, 'Crni rižoto', 'Black risotto', 'Riža, plodovi mora, začini, parmezan, crnilo sipe', 'Rice, seafood, spices, parmesan, cuttlefish ink', [], { size: '350 g', pair: WHITE }),
  i('rizoto-teletina', 'rizota', 1080, 'Rižoto sa teletinom', 'Veal risotto', 'Riža, teleći ramstek, pelat, začini, šampinjoni, mocarela, parmezan', 'Rice, veal rump steak, peeled tomatoes, spices, mushrooms, mozzarella, parmesan', [], { size: '350 g' }),
  i('rizoto-biftek', 'rizota', 1280, 'Rižoto sa biftekom i gorgonzolom', 'Beef and gorgonzola risotto', 'Riža, biftek, gorgonzola, šampinjoni, začini, neutralna pavlaka, parmezan', 'Rice, beef fillet, gorgonzola, mushrooms, spices, cream, parmesan', [], { size: '350 g', pair: RED }),

  i('tortilja-tuna', 'tortilje', 590, 'Tortilja sa tunjevinom', 'Tuna tortilla', 'Domaća tortilja, tunjevina, povrće, pelat, crveni sos, začini, pomfrit', 'Homemade tortilla, tuna, vegetables, peeled tomatoes, red sauce, spices, fries', [], { size: '580 g' }),
  i('tortilja-povrce', 'tortilje', 750, 'Tortilja sa povrćem', 'Vegetable tortilla', 'Domaća tortilja, paprika, tikvica, pelat, crveni sos, sir, začini, pomfrit', 'Homemade tortilla, peppers, courgette, peeled tomatoes, red sauce, cheese, spices, fries', ['vege'], { size: '580 g', photo: 'stock-tortilja-povrce' }),
  i('tortilja-piletina', 'tortilje', 750, 'Tortilja sa piletinom', 'Chicken tortilla', 'Domaća tortilja, piletina, povrće, sir, pavlaka, crveni sos, začini, pomfrit', 'Homemade tortilla, chicken, vegetables, cheese, sour cream, red sauce, spices, fries', [], { size: '580 g', photo: 'stock-tortilja-piletina' }),
  i('tortilja-curetina', 'tortilje', 750, 'Tortilja sa ćuretinom', 'Turkey tortilla', 'Domaća tortilja, ćuretina, sir, salata, paradajz, pavlaka, crveni sos, pomfrit', 'Homemade tortilla, turkey, cheese, lettuce, tomato, sour cream, red sauce, fries', [], { size: '580 g', photo: 'tortilja' }),
  i('tortilja-kulen', 'tortilje', 770, 'Tortilja sa kulenom', 'Kulen tortilla', 'Domaća tortilja, kulen, zelena salata, paradajz, pavlaka, sir, crveni sos, začini, pomfrit', 'Homemade tortilla, spicy kulen, lettuce, tomato, sour cream, cheese, red sauce, spices, fries', [], { size: '580 g' }),
  i('mexicana', 'tortilje', 770, 'Mexicana tortilja', 'Mexicana tortilla', 'Domaća tortilja, sir, meksička mješavina, crveni sos, začini, pomfrit', 'Homemade tortilla, cheese, Mexican mix, red sauce, spices, fries', [], { size: '580 g' }),
  i('tortilja-prsuta', 'tortilje', 800, 'Tortilja sa pršutom', 'Prosciutto tortilla', 'Domaća tortilja, pršuta, sir, zelena salata, paradajz, pavlaka, crveni sos, pomfrit', 'Homemade tortilla, prosciutto, cheese, lettuce, tomato, sour cream, red sauce, fries', [], { size: '580 g' }),
  i('tortilja-losos', 'tortilje', 970, 'Tortilja sa dimljenim lososom', 'Smoked salmon tortilla', 'Domaća tortilja, dimljeni losos, zelena salata, rukola, čeri, masline, crveni sos, začini, sir, pomfrit', 'Homemade tortilla, smoked salmon, lettuce, rocket, cherry tomatoes, olives, red sauce, spices, cheese, fries', [], { size: '580 g' }),
  i('tortilja-biftek', 'tortilje', 1050, 'Tortilja sa biftekom', 'Beef fillet tortilla', 'Domaća tortilja, juneći biftek, zelena salata, paradajz, crveni sos, sir, pomfrit', 'Homemade tortilla, beef fillet, lettuce, tomato, red sauce, cheese, fries', [], { size: '580 g', photo: 'stock-tortilja-biftek' }),
  i('palacinke-sunka', 'tortilje', 620, 'Slane palačinke šunka', 'Savoury crêpes with ham', 'Šunka, sir, tijesto, pavlaka, kiseli krastavac', 'Ham, cheese, dough, sour cream, pickles', [], { size: '350 g', photo: 'palacinke' }),
  i('palacinke-prsuta', 'tortilje', 640, 'Slane palačinke pršuta', 'Savoury crêpes with prosciutto', 'Pršuta, sir, tijesto, pavlaka, kiseli krastavac', 'Prosciutto, cheese, dough, sour cream, pickles', [], { size: '350 g' }),

  i('grcka', 'salate', 660, 'Grčka salata', 'Greek salad', 'Paradajz, krastavac, paprika, masline, luk, sir, začini, origano', 'Tomato, cucumber, peppers, olives, onion, cheese, spices, oregano', ['vege'], { size: '400 g', photo: 'stock-grcka' }),
  i('tuna-salata', 'salate', 760, 'Tuna salata', 'Tuna salad', 'Tunjevina, čeri, zelena salata, masline, krutoni, začini', 'Tuna, cherry tomatoes, lettuce, olives, croutons, spices', [], { size: '350 g', photo: 'stock-tuna-salata' }),
  i('cezar', 'salate', 830, 'Cezar salata', 'Caesar salad', 'Piletina, pančeta, parmezan, začini, salata, čeri, cezar sos, krutoni', 'Chicken, pancetta, parmesan, spices, lettuce, cherry tomatoes, Caesar dressing, croutons', [], { size: '400 g', photo: 'stock-cezar' }),
  i('capreze', 'salate', 930, 'Capreze salata', 'Caprese salad', 'Paradajz, mocarela, rukola, pesto, začini', 'Tomato, mozzarella, rocket, pesto, spices', ['vege'], { size: '400 g', photo: 'stock-capreze' }),
  i('atrium-salata', 'salate', 1260, 'Atrium salata', 'Atrium salad', 'Juneći biftek, rukola, zelena salata, čeri, badem, parmezan, pančeta, začini', 'Beef fillet, rocket, lettuce, cherry tomatoes, almonds, parmesan, pancetta, spices', ['chef'], { size: '400 g' }),
  i('sopska', 'salate', 360, 'Šopska salata, prilog', 'Shopska side salad', 'Paradajz, krastavac, paprika, luk, začini, sir', 'Tomato, cucumber, peppers, onion, spices, cheese', ['vege'], { size: '200 g' }),
  i('mijesana', 'salate', 360, 'Miješana salata, prilog', 'Mixed side salad', 'Zelena salata, rukola, čeri, začini', 'Lettuce, rocket, cherry tomatoes, spices', ['vege'], { size: '250 g', photo: 'stock-mijesana' }),

  i('bruskete-paradajz', 'bruskete', 490, 'Bruskete sa paradajzom', 'Tomato bruschetta', 'Baget, paradajz, pesto, mocarela, začini', 'Baguette, tomato, pesto, mozzarella, spices', ['vege'], { size: '250 g', photo: 'stock-bruskete-paradajz' }),
  i('bruskete-tuna', 'bruskete', 510, 'Bruskete sa tunjevinom', 'Tuna bruschetta', 'Baget, tunjevina, pelat, povrće, začini', 'Baguette, tuna, peeled tomatoes, vegetables, spices', [], { size: '250 g' }),
  i('bruskete-prsuta', 'bruskete', 630, 'Bruskete sa pršutom', 'Prosciutto bruschetta', 'Baget, pršuta, pesto, paradajz, mocarela, začini', 'Baguette, prosciutto, pesto, tomato, mozzarella, spices', [], { size: '250 g', photo: 'bruskete' }),

  i('plata-sireva', 'meze', 970, 'Plata sireva', 'Cheese board', 'Mocarela, gorgonzola, parmezan, domaći sir', 'Mozzarella, gorgonzola, parmesan, homemade cheese', ['vege'], { size: '250 g', pair: RED, photo: 'stock-plata-sireva' }),
  i('atrium-meza', 'meze', 1890, 'Atrium meza', 'Atrium meze', 'Njeguška pršuta, goveđa pršuta, kulen, teleća kobasica, masline, njeguška kobasica, parmezan, mocarela, gorgonzola, stari sir, pekarski krompir, sos za kobasice', 'Njeguši prosciutto, beef prosciutto, spicy kulen, veal sausage, olives, Njeguši sausage, parmesan, mozzarella, gorgonzola, aged cheese, roast potatoes, sausage sauce', ['chef'], { size: '750 g', pair: RED, photo: 'meza' }),

  i('sladoled', 'deserti', 160, 'Sladoled, kugla', 'Ice cream, one scoop', '', '', [], { size: '60 g', photo: 'stock-sladoled' }),
  i('slatke-krem', 'deserti', 360, 'Slatke palačinke sa kremom', 'Sweet crêpes with chocolate cream', '', '', [], { size: '250 g', photo: 'stock-slatke-krem' }),
  i('slatke-nutela', 'deserti', 380, 'Slatke palačinke sa nutelom', 'Sweet crêpes with Nutella', '', '', [], { size: '250 g' }),
  i('cheesecake', 'deserti', 420, 'Cheesecake', 'Cheesecake', '', '', [], { size: '200 g', photo: 'stock-cheesecake' }),
  i('tiramisu', 'deserti', 430, 'Tiramisu', 'Tiramisu', '', '', [], { size: '220 g', photo: 'tiramisu' }),
  i('pita-jabuka', 'deserti', 440, 'Pita od jabuka', 'Apple pie', '', '', [], { size: '260 g', photo: 'stock-pita-jabuka' }),
  i('souffle-pistaci', 'deserti', 490, 'Souffle pistaći', 'Pistachio soufflé', '', '', [], { size: '300 g' }),
  i('souffle-cokolada', 'deserti', 490, 'Souffle čokolada', 'Chocolate soufflé', '', '', [], { size: '300 g', photo: 'souffle' }),
  i('knedle', 'deserti', 490, 'Knedle', 'Sweet dumplings', '', '', [], { size: '160 g', photo: 'knedle' }),
  i('przeni-sladoled', 'deserti', 500, 'Prženi sladoled', 'Fried ice cream', '', '', [], { size: '200 g' }),

  i('kuvana-kafa', 'topli', 190, 'Kuvana kafa', 'Turkish coffee', '', '', [], { photo: 'stock-kuvana-kafa' }),
  i('espresso', 'topli', 170, 'Espresso', 'Espresso', '', '', [], { photo: 'stock-espresso' }),
  i('macchiato', 'topli', 180, 'Macchiato', 'Macchiato', '', '', [], { photo: 'stock-macchiato' }),
  i('deutsche', 'topli', 190, 'Deutsche', 'Deutsche', '', '', [], {  }),
  i('cappuccino', 'topli', 210, 'Cappuccino', 'Cappuccino', '', '', [], { photo: 'stock-cappuccino' }),
  i('caffe-latte', 'topli', 240, 'Caffè latte', 'Caffè latte', '', '', [], { photo: 'stock-caffe-latte' }),
  i('kafa-slag', 'topli', 200, 'Kafa sa šlagom', 'Coffee with whipped cream', '', '', [], {  }),
  i('kafa-ukus', 'topli', 240, 'Kafa sa ukusima', 'Flavoured coffee', '', '', [], {  }),
  i('nescafe', 'topli', 260, 'Nescafé', 'Nescafé', '', '', [], {  }),
  i('nescafe-slag', 'topli', 280, 'Nescafé sa šlagom', 'Nescafé with whipped cream', '', '', [], {  }),
  i('caj', 'topli', 200, 'Čaj', 'Tea', '', '', [], { photo: 'stock-caj' }),
  i('topla-cokolada', 'topli', 280, 'Topla čokolada', 'Hot chocolate', '', '', [], { photo: 'stock-topla-cokolada' }),
  i('topla-cokolada-slag', 'topli', 320, 'Topla čokolada sa šlagom', 'Hot chocolate with whipped cream', '', '', [], {  }),
  i('mlijeko', 'topli', 120, 'Mlijeko', 'Milk', '', '', [], { size: '0,2 l' }),
  i('kuvano-vino', 'topli', 250, 'Kuvano vino', 'Mulled wine', '', '', [], { here: true }),
  i('ice-coffee', 'topli', 380, 'Ice coffee', 'Ice coffee', '', '', [], { size: '0,15 l', photo: 'stock-ice-coffee' }),

  i('coca-cola', 'bezalkoholna', 260, 'Coca-Cola', 'Coca-Cola', '', '', [], { size: '0,25 l' }),
  i('coca-cola-zero', 'bezalkoholna', 260, 'Coca-Cola Zero', 'Coca-Cola Zero', '', '', [], { size: '0,25 l' }),
  i('fanta', 'bezalkoholna', 260, 'Fanta', 'Fanta', '', '', [], { size: '0,25 l' }),
  i('sprite', 'bezalkoholna', 260, 'Sprite', 'Sprite', '', '', [], { size: '0,25 l' }),
  i('tonic', 'bezalkoholna', 260, 'Tonic water', 'Tonic water', '', '', [], { size: '0,25 l' }),
  i('bitter-lemon', 'bezalkoholna', 260, 'Bitter lemon', 'Bitter lemon', '', '', [], { size: '0,25 l' }),
  i('cockta', 'bezalkoholna', 260, 'Cockta', 'Cockta', '', '', [], { size: '0,25 l' }),
  i('orangina', 'bezalkoholna', 320, 'Orangina', 'Orangina', '', '', [], { size: '0,25 l' }),
  i('sok', 'bezalkoholna', 250, 'Sok, flašica', 'Bottled juice', '', '', [], { size: '0,2 l' }),
  i('cedevita', 'bezalkoholna', 240, 'Cedevita', 'Cedevita', '', '', [], { size: '0,25 l' }),
  i('fuze-tea', 'bezalkoholna', 250, 'Fuze ledeni čaj', 'Fuze iced tea', '', '', [], { size: '0,2 l' }),
  i('limunada', 'bezalkoholna', 250, 'Limunada', 'Lemonade', 'Prirodni sok', 'Fresh juice', [], { size: '0,25 l', photo: 'stock-limunada' }),
  i('cijedjena-pomorandza', 'bezalkoholna', 290, 'Cijeđena pomorandža', 'Fresh orange juice', 'Prirodni sok', 'Fresh juice', [], { size: '0,25 l', photo: 'stock-cijedjena-pomorandza' }),
  i('cijedjeni-grejp', 'bezalkoholna', 330, 'Cijeđeni grejp', 'Fresh grapefruit juice', 'Prirodni sok', 'Fresh juice', [], { size: '0,25 l' }),
  i('vocni-mix', 'bezalkoholna', 390, 'Voćni mix', 'Mixed fruit juice', 'Prirodni sok', 'Fresh juice', [], { size: '0,25 l' }),
  i('americka-limunada', 'bezalkoholna', 400, 'Američka limunada', 'American lemonade', 'Prirodni sok', 'Fresh juice', [], { size: '0,25 l' }),
  i('guarana', 'bezalkoholna', 240, 'Guarana', 'Guarana', 'Energetski napitak', 'Energy drink', [], { size: '0,25 l' }),
  i('red-bull', 'bezalkoholna', 450, 'Red Bull', 'Red Bull', 'Energetski napitak', 'Energy drink', [], { size: '0,25 l' }),
  i('shark', 'bezalkoholna', 340, 'Shark', 'Shark', 'Energetski napitak', 'Energy drink', [], { size: '0,25 l' }),
  i('ultra-energy', 'bezalkoholna', 250, 'Ultra Energy', 'Ultra Energy', 'Energetski napitak', 'Energy drink', [], { size: '0,25 l' }),
  i('battery', 'bezalkoholna', 270, 'Battery', 'Battery', 'Energetski napitak', 'Energy drink', [], { size: '0,33 l' }),
  i('mineralna-gazirana', 'bezalkoholna', 170, 'Mineralna gazirana', 'Sparkling mineral water', 'Voda', 'Water', [], { size: '0,2 l' }),
  i('mineralna-gazirana-075', 'bezalkoholna', 370, 'Mineralna gazirana, 0,75 l', 'Sparkling mineral water, 0.75 l', 'Voda', 'Water', [], { size: '0,75 l', of: 'mineralna-gazirana' }),
  i('mineralna-negazirana', 'bezalkoholna', 170, 'Mineralna negazirana', 'Still mineral water', 'Voda', 'Water', [], { size: '0,2 l' }),
  i('mineralna-negazirana-075', 'bezalkoholna', 370, 'Mineralna negazirana, 0,75 l', 'Still mineral water, 0.75 l', 'Voda', 'Water', [], { size: '0,75 l', of: 'mineralna-negazirana' }),
  i('rosa-negazirana', 'bezalkoholna', 170, 'Rosa negazirana', 'Rosa still', 'Voda', 'Water', [], { size: '0,33 l' }),
  i('rosa-negazirana-075', 'bezalkoholna', 370, 'Rosa negazirana, 0,75 l', 'Rosa still, 0.75 l', 'Voda', 'Water', [], { size: '0,75 l', of: 'rosa-negazirana' }),
  i('rosa-gazirana', 'bezalkoholna', 170, 'Rosa gazirana', 'Rosa sparkling', 'Voda', 'Water', [], { size: '0,33 l' }),
  i('rosa-gazirana-075', 'bezalkoholna', 370, 'Rosa gazirana, 0,75 l', 'Rosa sparkling, 0.75 l', 'Voda', 'Water', [], { size: '0,75 l', of: 'rosa-gazirana' }),

  i('carlsberg', 'pivo', 320, 'Carlsberg', 'Carlsberg', 'Flaširano pivo', 'Bottled beer', [], { size: '0,25 l' }),
  i('tuborg', 'pivo', 300, 'Tuborg', 'Tuborg', 'Flaširano pivo', 'Bottled beer', [], { size: '0,33 l', photo: 'tuborg' }),
  i('budweiser', 'pivo', 320, 'Budweiser', 'Budweiser', 'Flaširano pivo', 'Bottled beer', [], { size: '0,33 l' }),
  i('budweiser-tamni', 'pivo', 320, 'Budweiser tamni', 'Budweiser dark', 'Flaširano pivo', 'Bottled beer', [], { size: '0,33 l' }),
  i('grimbergen', 'pivo', 320, 'Grimbergen Blonde', 'Grimbergen Blonde', 'Flaširano pivo', 'Bottled beer', [], { size: '0,33 l' }),
  i('kronenbourg', 'pivo', 320, 'Kronenbourg Blanc', 'Kronenbourg Blanc', 'Flaširano pivo', 'Bottled beer', [], { size: '0,33 l' }),
  i('san-miguel', 'pivo', 390, 'San Miguel Fresca', 'San Miguel Fresca', 'Flaširano pivo', 'Bottled beer', [], { size: '0,33 l' }),
  i('tuborg-ice', 'pivo', 290, 'Tuborg Ice', 'Tuborg Ice', 'Flaširano pivo', 'Bottled beer', [], { size: '0,33 l' }),
  i('erdinger', 'pivo', 390, 'Erdinger', 'Erdinger', 'Flaširano pivo', 'Bottled beer', [], { size: '0,33 l' }),
  i('carlsberg-toceni', 'pivo', 210, 'Carlsberg točeni', 'Carlsberg on tap', 'Točeno pivo', 'Draught beer', [], { size: '0,25 l', here: true }),
  i('carlsberg-toceni-05', 'pivo', 420, 'Carlsberg točeni, 0,5 l', 'Carlsberg on tap, 0.5 l', 'Točeno pivo', 'Draught beer', [], { size: '0,5 l', of: 'carlsberg-toceni', here: true }),
  i('tuborg-toceni', 'pivo', 250, 'Tuborg točeni', 'Tuborg on tap', 'Točeno pivo', 'Draught beer', [], { size: '0,33 l', here: true }),
  i('tuborg-toceni-05', 'pivo', 380, 'Tuborg točeni, 0,5 l', 'Tuborg on tap, 0.5 l', 'Točeno pivo', 'Draught beer', [], { size: '0,5 l', of: 'tuborg-toceni', here: true }),
  i('budweiser-toceni', 'pivo', 260, 'Budweiser tamni točeni', 'Budweiser dark on tap', 'Točeno pivo', 'Draught beer', [], { size: '0,33 l', here: true }),
  i('budweiser-toceni-05', 'pivo', 380, 'Budweiser tamni točeni, 0,5 l', 'Budweiser dark on tap, 0.5 l', 'Točeno pivo', 'Draught beer', [], { size: '0,5 l', of: 'budweiser-toceni', here: true }),
  i('erdinger-toceni', 'pivo', 320, 'Erdinger točeni', 'Erdinger on tap', 'Točeno pivo', 'Draught beer', [], { size: '0,33 l', here: true }),
  i('erdinger-toceni-05', 'pivo', 420, 'Erdinger točeni, 0,5 l', 'Erdinger on tap, 0.5 l', 'Točeno pivo', 'Draught beer', [], { size: '0,5 l', of: 'erdinger-toceni', here: true }),
  i('somersby', 'pivo', 330, 'Somersby', 'Somersby', 'Cider: kruška, borovnica, jabuka, mango, jagoda ili mandarina 0%', 'Cider: pear, blueberry, apple, mango, strawberry or mandarin 0%', [], { size: '0,33 l' }),
  i('smirnoff-ice', 'pivo', 390, 'Smirnoff Ice', 'Smirnoff Ice', '', '', [], { size: '0,33 l' }),

  i('aperol-spritz', 'kokteli', 750, 'Aperol Spritz', 'Aperol Spritz', '', '', [], { size: '0,2 l', here: true, photo: 'stock-aperol-spritz' }),
  i('limoncello-spritz', 'kokteli', 750, 'Limoncello Spritz', 'Limoncello Spritz', '', '', [], { size: '0,2 l', here: true }),
  i('margarita', 'kokteli', 600, 'Margarita', 'Margarita', '', '', [], { size: '0,1 l', here: true, photo: 'stock-margarita' }),
  i('moscow-mule', 'kokteli', 700, 'Moscow Mule', 'Moscow Mule', '', '', [], { size: '0,2 l', here: true }),
  i('negroni', 'kokteli', 600, 'Negroni', 'Negroni', '', '', [], { size: '0,2 l', here: true, photo: 'stock-negroni' }),
  i('cosmopolitan', 'kokteli', 650, 'Cosmopolitan', 'Cosmopolitan', '', '', [], { size: '0,2 l', here: true, photo: 'stock-cosmopolitan' }),
  i('espresso-martini', 'kokteli', 650, 'Espresso Martini', 'Espresso Martini', '', '', [], { size: '0,1 l', here: true }),
  i('mojito', 'kokteli', 600, 'Mojito', 'Mojito', '', '', [], { size: '0,2 l', here: true, photo: 'stock-mojito' }),
  i('blue-lagoon', 'kokteli', 600, 'Blue Lagoon', 'Blue Lagoon', '', '', [], { size: '0,2 l', here: true }),

  i('ballantines', 'viski', 270, 'Ballantine\'s Finest', 'Ballantine\'s Finest', 'Viski', 'Whiskey', [], { size: '0,03 l', here: true }),
  i('chivas-12', 'viski', 390, 'Chivas Regal 12', 'Chivas Regal 12', 'Viski', 'Whiskey', [], { size: '0,03 l', here: true }),
  i('chivas-xv', 'viski', 650, 'Chivas Regal XV', 'Chivas Regal XV', 'Viski', 'Whiskey', [], { size: '0,03 l', here: true }),
  i('chivas-18', 'viski', 950, 'Chivas Regal 18', 'Chivas Regal 18', 'Viski', 'Whiskey', [], { size: '0,03 l', here: true }),
  i('royal-salute', 'viski', 1900, 'Chivas Royal Salute 21', 'Chivas Royal Salute 21', 'Viski', 'Whiskey', [], { size: '0,03 l', here: true }),
  i('jw-red', 'viski', 270, 'Johnnie Walker Red Label', 'Johnnie Walker Red Label', 'Viski', 'Whiskey', [], { size: '0,03 l', here: true }),
  i('jw-black', 'viski', 550, 'Johnnie Walker Black Label', 'Johnnie Walker Black Label', 'Viski', 'Whiskey', [], { size: '0,03 l', here: true }),
  i('four-roses', 'viski', 280, 'Four Roses', 'Four Roses', 'Viski', 'Whiskey', [], { size: '0,03 l', here: true }),
  i('skrewball', 'viski', 400, 'Skrewball', 'Skrewball', 'Viski', 'Whiskey', [], { size: '0,03 l', here: true }),
  i('jack-daniels', 'viski', 360, 'Jack Daniel\'s', 'Jack Daniel\'s', 'Viski', 'Whiskey', [], { size: '0,03 l', here: true }),
  i('jack-single', 'viski', 650, 'Jack Daniel\'s Single Barrel', 'Jack Daniel\'s Single Barrel', 'Viski', 'Whiskey', [], { size: '0,03 l', here: true }),
  i('aberlour', 'viski', 700, 'Aberlour', 'Aberlour', 'Viski', 'Whiskey', [], { size: '0,03 l', here: true }),
  i('jameson', 'viski', 320, 'Jameson', 'Jameson', 'Viski', 'Whiskey', [], { size: '0,03 l', here: true }),
  i('jameson-black', 'viski', 550, 'Jameson Black Barrel', 'Jameson Black Barrel', 'Viski', 'Whiskey', [], { size: '0,03 l', here: true }),
  i('tullamore', 'viski', 280, 'Tullamore Dew', 'Tullamore Dew', 'Viski', 'Whiskey', [], { size: '0,03 l', here: true }),
  i('martell-vs', 'viski', 500, 'Martell V.S.', 'Martell V.S.', 'Konjak', 'Cognac', [], { size: '0,03 l', here: true }),
  i('martell-vsop', 'viski', 650, 'Martell V.S.O.P.', 'Martell V.S.O.P.', 'Konjak', 'Cognac', [], { size: '0,03 l', here: true }),
  i('martell-xo', 'viski', 1900, 'Martell X.O.', 'Martell X.O.', 'Konjak', 'Cognac', [], { size: '0,03 l', here: true }),
  i('courvoisier', 'viski', 500, 'Courvoisier V.S.', 'Courvoisier V.S.', 'Konjak', 'Cognac', [], { size: '0,03 l', here: true }),
  i('hennessy-vs', 'viski', 500, 'Hennessy V.S.', 'Hennessy V.S.', 'Konjak', 'Cognac', [], { size: '0,03 l', here: true }),
  i('hennessy-vsop', 'viski', 950, 'Hennessy V.S.O.P.', 'Hennessy V.S.O.P.', 'Konjak', 'Cognac', [], { size: '0,03 l', here: true }),
  i('hennessy-xo', 'viski', 1900, 'Hennessy X.O.', 'Hennessy X.O.', 'Konjak', 'Cognac', [], { size: '0,03 l', here: true }),

  i('meduska', 'zestoka', 240, 'Meduška', 'Meduška', 'Medna rakija', 'Honey brandy', [], { size: '0,03 l', here: true }),
  i('absolut', 'zestoka', 240, 'Absolut', 'Absolut', 'Votka', 'Vodka', [], { size: '0,03 l', here: true }),
  i('belvedere', 'zestoka', 550, 'Belvedere', 'Belvedere', 'Votka', 'Vodka', [], { size: '0,03 l', here: true }),
  i('grey-goose', 'zestoka', 550, 'Grey Goose', 'Grey Goose', 'Votka', 'Vodka', [], { size: '0,03 l', here: true }),
  i('beefeater', 'zestoka', 240, 'Beefeater', 'Beefeater', 'Džin', 'Gin', [], { size: '0,03 l', here: true }),
  i('malfy', 'zestoka', 380, 'Malfy', 'Malfy', 'Džin', 'Gin', [], { size: '0,03 l', here: true }),
  i('malfy-arancia', 'zestoka', 380, 'Malfy Arancia', 'Malfy Arancia', 'Džin', 'Gin', [], { size: '0,03 l', here: true }),
  i('monkey-47', 'zestoka', 750, 'Monkey 47', 'Monkey 47', 'Džin', 'Gin', [], { size: '0,03 l', here: true }),
  i('carolans', 'zestoka', 300, 'Carolans', 'Carolans', 'Liker', 'Liqueur', [], { size: '0,03 l', here: true }),
  i('baileys', 'zestoka', 300, 'Baileys', 'Baileys', 'Liker', 'Liqueur', [], { size: '0,03 l', here: true }),
  i('aperol', 'zestoka', 370, 'Aperol', 'Aperol', 'Liker', 'Liqueur', [], { size: '0,03 l', here: true }),
  i('olmeca-blanco', 'zestoka', 290, 'Olmeca Blanco', 'Olmeca Blanco', 'Tekila', 'Tequila', [], { size: '0,03 l', here: true }),
  i('olmeca-gold', 'zestoka', 290, 'Olmeca Gold', 'Olmeca Gold', 'Tekila', 'Tequila', [], { size: '0,03 l', here: true }),
  i('ramazzotti', 'zestoka', 270, 'Ramazzotti', 'Ramazzotti', 'Dižestiv', 'Digestif', [], { size: '0,03 l', here: true }),
  i('ramazzotti-limoncello', 'zestoka', 250, 'Ramazzotti Limoncello', 'Ramazzotti Limoncello', 'Dižestiv', 'Digestif', [], { size: '0,03 l', here: true }),
  i('jagermeister', 'zestoka', 290, 'Jägermeister', 'Jägermeister', 'Dižestiv', 'Digestif', [], { size: '0,03 l', here: true }),
  i('amaro-montenegro', 'zestoka', 260, 'Amaro Montenegro', 'Amaro Montenegro', 'Dižestiv', 'Digestif', [], { size: '0,03 l', here: true }),
  i('gorki-list', 'zestoka', 250, 'Gorki list', 'Gorki list', 'Dižestiv', 'Digestif', [], { size: '0,03 l', here: true }),
  i('pelinkovac', 'zestoka', 230, 'Maraska Pelinkovac', 'Maraska Pelinkovac', 'Dižestiv', 'Digestif', [], { size: '0,03 l', here: true }),
  i('vinjak', 'zestoka', 210, 'Vinjak', 'Vinjak', 'Dižestiv', 'Digestif', [], { size: '0,03 l', here: true }),
  i('stock', 'zestoka', 240, 'Stock', 'Stock', 'Dižestiv', 'Digestif', [], { size: '0,03 l', here: true }),
  i('martini-bianco', 'zestoka', 270, 'Martini Bianco', 'Martini Bianco', 'Dižestiv', 'Digestif', [], { size: '0,05 l', here: true }),
  i('martini-rosso', 'zestoka', 270, 'Martini Rosso', 'Martini Rosso', 'Dižestiv', 'Digestif', [], { size: '0,05 l', here: true }),
  i('campari', 'zestoka', 270, 'Campari', 'Campari', 'Dižestiv', 'Digestif', [], { size: '0,05 l', here: true }),
  i('havana-3', 'zestoka', 250, 'Havana Club 3', 'Havana Club 3', 'Rum', 'Rum', [], { here: true }),
  i('havana-7', 'zestoka', 400, 'Havana Club 7', 'Havana Club 7', 'Rum', 'Rum', [], { here: true }),
  i('captain-morgan', 'zestoka', 250, 'Captain Morgan', 'Captain Morgan', 'Rum', 'Rum', [], { size: '0,03 l', here: true }),
];

export const ITEM = new Map(MENU.map((item) => [item.id, item]));

export const TAGS: Record<Tag, [string, string]> = {
  vege: ['Vege', 'Veggie'],
  hot: ['Ljuto', 'Spicy'],
  chef: ['Preporuka šefa', "Chef's pick"],
};
