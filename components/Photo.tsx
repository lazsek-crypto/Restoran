import Image, { type StaticImageData } from 'next/image';
import type { PhotoName } from '@/lib/menu';
import arrabbiata from '@/public/images/menu/arrabbiata.webp';
import atriumBurger from '@/public/images/menu/atrium-burger.webp';
import bar from '@/public/images/bar.webp';
import basta from '@/public/images/basta.webp';
import biftekUlje from '@/public/images/menu/biftek-ulje.webp';
import brancin from '@/public/images/menu/brancin.webp';
import bruskete from '@/public/images/menu/bruskete.webp';
import engleski from '@/public/images/menu/engleski.webp';
import enterijer from '@/public/images/enterijer.webp';
import fit from '@/public/images/menu/fit.webp';
import hero from '@/public/images/hero.webp';
import knedle from '@/public/images/menu/knedle.webp';
import losos from '@/public/images/menu/losos.webp';
import meza from '@/public/images/menu/meza.webp';
import mixKobasica from '@/public/images/menu/mix-kobasica.webp';
import palacinke from '@/public/images/menu/palacinke.webp';
import piletinaKari from '@/public/images/menu/piletina-kari.webp';
import piletinaPunjena from '@/public/images/menu/piletina-punjena.webp';
import piletinaSampinjoni from '@/public/images/menu/piletina-sampinjoni.webp';
import pizzaAtrium from '@/public/images/menu/pizza-atrium.webp';
import potaz from '@/public/images/menu/potaz.webp';
import privatnaSala from '@/public/images/privatna-sala.webp';
import prosciutto from '@/public/images/menu/prosciutto.webp';
import quattroStagioni from '@/public/images/menu/quattro-stagioni.webp';
import rizoto from '@/public/images/menu/rizoto.webp';
import sendvic from '@/public/images/menu/sendvic.webp';
import souffle from '@/public/images/menu/souffle.webp';
import stapici from '@/public/images/menu/stapici.webp';
import taljata from '@/public/images/menu/taljata.webp';
import tiramisu from '@/public/images/menu/tiramisu.webp';
import tomato from '@/public/images/menu/tomato.webp';
import tortilja from '@/public/images/menu/tortilja.webp';
import tuborg from '@/public/images/menu/tuborg.webp';
import vece from '@/public/images/vece.webp';
import sAmatriciana from '@/public/images/stock/amatriciana.webp';
import sAperolSpritz from '@/public/images/stock/aperol-spritz.webp';
import sAtriumBiftek from '@/public/images/stock/atrium-biftek.webp';
import sAtriumPasta from '@/public/images/stock/atrium-pasta.webp';
import sAtriumPizzaGovedja from '@/public/images/stock/atrium-pizza-govedja.webp';
import sAzijska from '@/public/images/stock/azijska.webp';
import sBeerPizza from '@/public/images/stock/beer-pizza.webp';
import sBiftekZar from '@/public/images/stock/biftek-zar.webp';
import sBrusketeParadajz from '@/public/images/stock/bruskete-paradajz.webp';
import sCaffeLatte from '@/public/images/stock/caffe-latte.webp';
import sCaj from '@/public/images/stock/caj.webp';
import sCappuccino from '@/public/images/stock/cappuccino.webp';
import sCapreze from '@/public/images/stock/capreze.webp';
import sCapricciosa from '@/public/images/stock/capricciosa.webp';
import sCarbonara from '@/public/images/stock/carbonara.webp';
import sCezar from '@/public/images/stock/cezar.webp';
import sCheesecake from '@/public/images/stock/cheesecake.webp';
import sChickenPesto from '@/public/images/stock/chicken-pesto.webp';
import sCijedjenaPomorandza from '@/public/images/stock/cijedjena-pomorandza.webp';
import sClassicBurger from '@/public/images/stock/classic-burger.webp';
import sCosmopolitan from '@/public/images/stock/cosmopolitan.webp';
import sDiavolo from '@/public/images/stock/diavolo.webp';
import sEspresso from '@/public/images/stock/espresso.webp';
import sFormaggiPasta from '@/public/images/stock/formaggi-pasta.webp';
import sFunghi from '@/public/images/stock/funghi.webp';
import sGrcka from '@/public/images/stock/grcka.webp';
import sIceCoffee from '@/public/images/stock/ice-coffee.webp';
import sKlub from '@/public/images/stock/klub.webp';
import sKuvanaKafa from '@/public/images/stock/kuvana-kafa.webp';
import sLimunada from '@/public/images/stock/limunada.webp';
import sMacchiato from '@/public/images/stock/macchiato.webp';
import sMargarita from '@/public/images/stock/margarita.webp';
import sMargherita from '@/public/images/stock/margherita.webp';
import sMedaljoni from '@/public/images/stock/medaljoni.webp';
import sMijesana from '@/public/images/stock/mijesana.webp';
import sMojito from '@/public/images/stock/mojito.webp';
import sNegroni from '@/public/images/stock/negroni.webp';
import sPastaSir from '@/public/images/stock/pasta-sir.webp';
import sPiletinaKikiriki from '@/public/images/stock/piletina-kikiriki.webp';
import sPiletinaZar from '@/public/images/stock/piletina-zar.webp';
import sPitaJabuka from '@/public/images/stock/pita-jabuka.webp';
import sPizzaCuretina from '@/public/images/stock/pizza-curetina.webp';
import sPlataSireva from '@/public/images/stock/plata-sireva.webp';
import sPopeci from '@/public/images/stock/popeci.webp';
import sQuattroFormaggi from '@/public/images/stock/quattro-formaggi.webp';
import sRamstekZar from '@/public/images/stock/ramstek-zar.webp';
import sRizotoMore from '@/public/images/stock/rizoto-more.webp';
import sRizotoPiletina from '@/public/images/stock/rizoto-piletina.webp';
import sSeafoodPasta from '@/public/images/stock/seafood-pasta.webp';
import sSendvicCuretina from '@/public/images/stock/sendvic-curetina.webp';
import sSendvicKulen from '@/public/images/stock/sendvic-kulen.webp';
import sSendvicPrsuta from '@/public/images/stock/sendvic-prsuta.webp';
import sSladoled from '@/public/images/stock/sladoled.webp';
import sSlatkeKrem from '@/public/images/stock/slatke-krem.webp';
import sTelecaCorba from '@/public/images/stock/teleca-corba.webp';
import sToplaCokolada from '@/public/images/stock/topla-cokolada.webp';
import sTortiljaBiftek from '@/public/images/stock/tortilja-biftek.webp';
import sTortiljaPiletina from '@/public/images/stock/tortilja-piletina.webp';
import sTortiljaPovrce from '@/public/images/stock/tortilja-povrce.webp';
import sTostKulen from '@/public/images/stock/tost-kulen.webp';
import sTostSunka from '@/public/images/stock/tost-sunka.webp';
import sTunaSalata from '@/public/images/stock/tuna-salata.webp';
import sVegetarianPasta from '@/public/images/stock/vegetarian-pasta.webp';
import sVegetariana from '@/public/images/stock/vegetariana.webp';

/**
 * Atrium's own dishes and rooms, cut from its Instagram and Google profile and
 * retouched. Google ones need permission or replacement before the site leaves
 * demo: basta and knedle were taken by guests; hero, atrium-burger and prosciutto
 * are credited to Glovo; sendvic, stapici and arrabbiata show no author.
 *
 * `stock-*` are free Unsplash photos (Unsplash License) standing in until the
 * restaurant shoots its own. To replace one, overwrite images/stock/<dish>.webp
 * and, once none are left, drop the note in MenuApp. Every version of a file gets
 * its own hashed URL.
 */
const PHOTOS: Record<PhotoName, StaticImageData> = {
  arrabbiata, 'atrium-burger': atriumBurger, bar, basta, 'biftek-ulje': biftekUlje, brancin, bruskete, engleski, enterijer, fit, hero, knedle, losos, meza, 'mix-kobasica': mixKobasica, palacinke, 'piletina-kari': piletinaKari, 'piletina-punjena': piletinaPunjena, 'piletina-sampinjoni': piletinaSampinjoni, 'pizza-atrium': pizzaAtrium, potaz, 'privatna-sala': privatnaSala, prosciutto, 'quattro-stagioni': quattroStagioni, rizoto, sendvic, souffle, stapici, taljata, tiramisu, tomato, tortilja, tuborg, vece,
  'stock-margherita': sMargherita, 'stock-diavolo': sDiavolo, 'stock-quattro-formaggi': sQuattroFormaggi, 'stock-beer-pizza': sBeerPizza, 'stock-capricciosa': sCapricciosa, 'stock-vegetariana': sVegetariana, 'stock-funghi': sFunghi, 'stock-pizza-curetina': sPizzaCuretina, 'stock-atrium-pizza-govedja': sAtriumPizzaGovedja, 'stock-sendvic-prsuta': sSendvicPrsuta, 'stock-sendvic-kulen': sSendvicKulen, 'stock-sendvic-curetina': sSendvicCuretina, 'stock-klub': sKlub, 'stock-tost-sunka': sTostSunka, 'stock-tost-kulen': sTostKulen, 'stock-popeci': sPopeci, 'stock-azijska': sAzijska, 'stock-piletina-zar': sPiletinaZar, 'stock-piletina-kikiriki': sPiletinaKikiriki, 'stock-biftek-zar': sBiftekZar, 'stock-ramstek-zar': sRamstekZar, 'stock-atrium-biftek': sAtriumBiftek, 'stock-medaljoni': sMedaljoni, 'stock-pasta-sir': sPastaSir, 'stock-classic-burger': sClassicBurger, 'stock-teleca-corba': sTelecaCorba, 'stock-carbonara': sCarbonara, 'stock-amatriciana': sAmatriciana, 'stock-seafood-pasta': sSeafoodPasta, 'stock-atrium-pasta': sAtriumPasta, 'stock-chicken-pesto': sChickenPesto, 'stock-formaggi-pasta': sFormaggiPasta, 'stock-vegetarian-pasta': sVegetarianPasta, 'stock-rizoto-more': sRizotoMore, 'stock-rizoto-piletina': sRizotoPiletina, 'stock-tortilja-piletina': sTortiljaPiletina, 'stock-tortilja-biftek': sTortiljaBiftek, 'stock-tortilja-povrce': sTortiljaPovrce, 'stock-cezar': sCezar, 'stock-grcka': sGrcka, 'stock-mijesana': sMijesana, 'stock-capreze': sCapreze, 'stock-tuna-salata': sTunaSalata, 'stock-bruskete-paradajz': sBrusketeParadajz, 'stock-plata-sireva': sPlataSireva, 'stock-sladoled': sSladoled, 'stock-cheesecake': sCheesecake, 'stock-pita-jabuka': sPitaJabuka, 'stock-slatke-krem': sSlatkeKrem, 'stock-kuvana-kafa': sKuvanaKafa, 'stock-espresso': sEspresso, 'stock-macchiato': sMacchiato, 'stock-cappuccino': sCappuccino, 'stock-caffe-latte': sCaffeLatte, 'stock-ice-coffee': sIceCoffee, 'stock-topla-cokolada': sToplaCokolada, 'stock-caj': sCaj, 'stock-limunada': sLimunada, 'stock-cijedjena-pomorandza': sCijedjenaPomorandza, 'stock-aperol-spritz': sAperolSpritz, 'stock-margarita': sMargarita, 'stock-mojito': sMojito, 'stock-negroni': sNegroni, 'stock-cosmopolitan': sCosmopolitan,
};

/** Where the dish sits when the frame is not the photo's own shape. Everything else is centred. */
const FOCUS: Partial<Record<PhotoName, string>> = {
  'atrium-burger': '22% 70%', 'biftek-ulje': '50% 80%', brancin: '50% 88%', bruskete: '50% 60%', engleski: '50% 75%', fit: '50% 78%', knedle: '38% 50%', losos: '50% 92%',
  'piletina-punjena': '50% 82%', potaz: '50% 35%', stapici: '50% 48%', taljata: '50% 70%', tiramisu: '50% 92%', tortilja: '40% 50%',
};

type Props = { name: PhotoName; alt: string; sizes: string; className?: string; position?: string; priority?: boolean; square?: boolean };

/**
 * Fills its parent, which sets the size, so nothing shifts while it loads.
 * `square` is for thumbnails sized in px: a landscape photo cropped to a square
 * is drawn wider than its frame, so it needs a wider file to stay sharp.
 */
export default function Photo({ name, alt, sizes, className = '', position, priority, square }: Props) {
  const src = PHOTOS[name];
  const stretch = square ? Math.max(1, src.width / src.height) : 1;
  const fitted = sizes.replace(/(\d+)px(?!\))/g, (_, px: string) => `${Math.ceil(Number(px) * stretch)}px`);
  return <Image src={src} alt={alt} fill sizes={fitted} priority={priority} quality={95} placeholder="blur" className={`object-cover ${className}`} style={{ objectPosition: position ?? FOCUS[name] }} />;
}
