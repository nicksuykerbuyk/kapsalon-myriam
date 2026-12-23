/**
 * Prijslijst van het salon, volgens het document van Myriam met prijzen vanaf 1 januari 2027.
 * Minuten staan bewust niet op de website.
 * Een prijs met meerdere regels: elke regel apart in de lijst `price`.
 * Lange lijsten zijn opgedeeld in `groups` (tussentitels), korte gebruiken enkel `items`.
 * `id` is het anker voor links als /prijslijst/#dames.
 */
export interface PriceItem {
  name: string;
  price: string[];
}

export interface PriceGroup {
  title: string;
  /** Korte opmerking onder de tussentitel */
  note?: string;
  /** Prijs naast de tussentitel, als er geen aparte regels zijn */
  price?: string;
  items?: PriceItem[];
}

export interface PriceList {
  id: string;
  title: string;
  description?: string;
  items?: PriceItem[];
  groups?: PriceGroup[];
  /** Opmerking onderaan de lijst */
  footnote?: string;
}

const uitlegPrijzen =
  'Waarom onze prijzen verschillen: Elk kapsel is uniek. Daarom variëren onze prijzen volgens haarlengte en behandeling. Zo kunnen we voor iedereen de juiste tijd, zorg en kwaliteit garanderen.';

export const prijslijst: PriceList[] = [
  {
    id: 'dames',
    title: 'Dames',
    description: uitlegPrijzen,
    groups: [
      {
        title: 'Snit',
        items: [
          { name: 'Kort', price: ['€ 30,00'] },
          { name: 'Normaal', price: ['€ 34,00'] },
          { name: 'Nieuwe snit (of lang)', price: ['€ 38,00'] },
          { name: '+ wassen', price: ['+ € 4,00'] },
          { name: 'Versteviging', price: ['€ 3,00'] },
          { name: 'Hair touch up', price: ['€ 4,00'] },
          { name: 'Alleen wassen (zonder knippen)', price: ['€ 6,00'] },
        ],
      },
      {
        title: 'Brushen',
        note: 'zonder wassen − € 3,00',
        items: [
          { name: 'Heel kort', price: ['€ 30,00'] },
          { name: 'Normaal', price: ['€ 34,00'] },
          { name: 'Carré (of dik haar)', price: ['€ 43,00'] },
          { name: 'Lang (of dik haar)', price: ['€ 55,00'] },
        ],
      },
      {
        title: 'Snit + brushen',
        note: 'zonder wassen − € 3,00',
        items: [
          { name: 'Kort', price: ['€ 52,00'] },
          { name: 'Normaal', price: ['€ 63,00'] },
          { name: 'Carré (of dik haar)', price: ['€ 72,00'] },
          { name: 'Lang (of dik haar)', price: ['€ 82,00'] },
        ],
      },
      {
        title: 'Snit + modeldrogen',
        note: 'zonder wassen − € 3,00',
        price: '€ 55,00',
      },
      {
        title: 'Handdrogen',
        note: 'zonder wassen − € 3,00',
        items: [
          { name: 'Kort', price: ['€ 15,00'] },
          { name: 'Lang', price: ['€ 22,00'] },
        ],
      },
      {
        title: 'Snit + handdrogen',
        note: 'zonder wassen − € 3,00',
        items: [
          { name: 'Kort', price: ['€ 41,00'] },
          { name: 'Lang', price: ['€ 55,00'] },
        ],
      },
      {
        title: 'Watergolf',
        note: 'zonder wassen − € 3,00',
        items: [
          { name: 'Volledig', price: ['€ 34,00'] },
          { name: 'Volledig + snit', price: ['€ 56,00'] },
          { name: 'Gedeeltelijk', price: ['€ 30,00'] },
          { name: 'Gedeeltelijk + snit', price: ['€ 50,00'] },
        ],
      },
      {
        title: 'Opsteken',
        price: '€ 21,00 – € 29,00 – € 34,00 – € 68,00',
      },
      {
        title: 'Verzorging',
        items: [
          { name: 'Masker of conditioner', price: ['€ 6,00'] },
          { name: 'Masker of conditioner (lang haar)', price: ['€ 10,00'] },
          { name: 'Leave-in', price: ['€ 4,00'] },
        ],
      },
      {
        title: 'Permanent (all-in)',
        items: [
          { name: 'Volledig', price: ['€ 140,00'] },
          { name: 'Deelpermanent (oren en nek niet)', price: ['€ 120,00'] },
          { name: 'Alleen bovenop', price: ['€ 109,00'] },
          { name: 'Extra product 1/2 fles', price: ['+ € 6,50'] },
          { name: 'Extra product 1 fles', price: ['+ € 13,00'] },
          { name: 'Nat buiten', price: ['€ 109,00'] },
          { name: 'Niet knippen', price: ['− € 16,00'] },
        ],
      },
      {
        title: 'Kleuren',
        items: [
          { name: 'Uitgroei Majirel (60 of 40 gr)', price: ['€ 47,00'] },
          { name: 'Uitgroei Inoa (60 of 40 gr)', price: ['€ 49,00'] },
          { name: 'Uitgroei 1/2 dosis Majirel (30 gr)', price: ['€ 37,00'] },
          { name: 'Uitgroei 1/2 dosis Inoa (30 gr)', price: ['€ 39,00'] },
        ],
      },
      {
        title: 'Kleuren: extra product',
        items: [
          { name: '1 tube', price: ['Majirel: + € 16,00', 'Inoa: + € 18,00'] },
          { name: '1/2 tube', price: ['Majirel: + € 8,00', 'Inoa: + € 9,00'] },
          { name: '1/4 tube', price: ['Majirel: + € 4,00', 'Inoa: + € 5,00'] },
          { name: '1/8 tube', price: ['Majirel: + € 2,00', 'Inoa: + € 2,50'] },
        ],
      },
      {
        title: 'Alleen voorste boordje kleuren',
        items: [
          { name: '1/8 verf', price: ['€ 16,00'] },
          { name: '1/4 verf', price: ['€ 18,00'] },
          { name: 'Lokjes in verf met kamtechniek', price: ['€ 15,00'] },
        ],
      },
      {
        title: 'Balayage: ingepakte lokken',
        items: [
          { name: '1/2 balayage', price: ['€ 46,00'] },
          { name: 'Kort haar of uitgroei', price: ['€ 58,00'] },
          { name: 'Halflang', price: ['€ 72,00'] },
          { name: 'Lang', price: ['€ 86,00 – € 100,00'] },
          { name: 'Op dag van kleuring 1 ingepakt lokje', price: ['x 1,30'] },
        ],
      },
      {
        title: 'Balayage: spatolat',
        items: [
          { name: 'Kort haar of uitgroei', price: ['€ 44,00'] },
          { name: 'Grote uitgroei (> 2 cm)', price: ['€ 58,00'] },
          { name: '(Half)lang', price: ['€ 72,00 – € 86,00 – € 100,00'] },
        ],
      },
      {
        title: 'Meches met muts',
        items: [
          { name: 'Kort of alleen bovenop', price: ['€ 36,00'] },
          { name: 'Normaal', price: ['€ 50,00'] },
          { name: 'Extra veel plukjes', price: ['€ 59,00'] },
        ],
      },
      {
        title: 'Ontkleuren',
        items: [
          { name: 'Kort haar of uitgroei (< 2 cm) (20 gr)', price: ['€ 36,00'] },
          { name: 'Uitgroei (> 2 cm) (40 gr)', price: ['€ 48,00'] },
          { name: '+ extra 20 gr', price: ['+ € 6,00'] },
          { name: 'Volledig', price: ['€ 70,00'] },
        ],
      },
      {
        title: 'Kleurshampoo',
        items: [
          { name: '1 dosis (60 of 40 gr)', price: ['€ 47,00'] },
          { name: '1/2 tube (30 gr) (toepassing inbegrepen)', price: ['+ € 37,00'] },
          { name: 'Extra 1 dosis (diacolor)', price: ['+ € 17,00'] },
          { name: 'Extra 1 dosis (dialight)', price: ['+ € 16,00'] },
        ],
      },
      {
        title: 'Extra toner op dag van balayage/permanent',
        items: [
          { name: 'Plus 1/2 dosis (30 gr)', price: ['€ 22,00'] },
          { name: 'Plus 1 dosis (60 gr)', price: ['€ 30,00'] },
        ],
      },
      {
        title: 'Voorpigmenteren op dag van kleuring',
        items: [
          { name: 'Plus 1/2 dosis', price: ['zie product Majirel of Inoa'] },
          { name: 'Plus 1 dosis', price: ['zie product Majirel of Inoa'] },
        ],
      },
      {
        title: 'Decaperen (timing)',
        price: 'x 1,40',
      },
    ],
    footnote: 'Versteviging of gladmaker inbegrepen',
  },
  {
    id: 'heren',
    title: 'Heren',
    description: uitlegPrijzen,
    items: [
      { name: 'Snit (kleine bijwerking)', price: ['€ 23,00'] },
      { name: 'Snit', price: ['€ 27,00'] },
      { name: 'Snit (veel haar)', price: ['€ 30,00'] },
      { name: 'Wassen', price: ['+ € 4,00'] },
      { name: 'Wassen + snit + drogen', price: ['€ 34,00'] },
      { name: 'Met tondeuze', price: ['€ 19,00'] },
      { name: 'Baard trimmen', price: ['€ 13,00'] },
    ],
  },
  {
    id: 'kinderkapsel',
    title: 'Kinderen',
    items: [
      { name: 'Baby’s 0 – 3 jaar', price: ['€ 16,00'] },
      { name: 'Tot 6 jaar', price: ['€ 23,00'] },
      { name: '+ wassen', price: ['+ € 4,00'] },
    ],
  },
  {
    id: 'frou-frou',
    title: 'Frou-frou',
    items: [
      { name: 'Klein', price: ['€ 6,00'] },
      { name: 'Vol', price: ['€ 11,00'] },
    ],
  },
  {
    id: 'zonnebank',
    title: 'Zonnebank',
    items: [
      { name: '1/2 beurt', price: ['€ 7,00'] },
      { name: '1 beurt', price: ['€ 15,00'] },
      { name: 'Abonnement (2 beurten gratis)', price: ['€ 127,00'] },
    ],
  },
  {
    id: 'krullen',
    title: 'Krullen',
    description:
      'De behandelingen met verschillende prijzen zijn steeds in functie van dikte en lengte van het haar. Onze prijs is gebaseerd op de tijd en het product dat nodig is voor elk kapsel.',
    items: [
      { name: 'Deluxe (knippen + wassen + verzorging + stijlen)', price: ['€ 95,00'] },
      { name: 'Basic (knippen + wassen + verzorging)', price: ['€ 48,00 – € 74,00'] },
      { name: 'Behandeling all-in Olaplex (detox + wassen + knippen + leave-in + stijlen)', price: ['€ 180,00'] },
      { name: 'Diep verzorgende Olaplex', price: ['€ 85,00'] },
    ],
  },
];
