/**
 * Prijslijst van het salon (overgenomen van de vorige site).
 * Een prijs met meerdere regels: elke regel apart in de lijst `price`.
 * `id` is het anker voor links als /prijslijst/#dames.
 */
export interface PriceItem {
  name: string;
  price: string[];
}

export interface PriceList {
  id: string;
  title: string;
  description?: string;
  items: PriceItem[];
}

const uitlegPrijzen =
  'Waarom onze prijzen verschillen: Elk kapsel is uniek. Daarom variëren onze prijzen volgens haarlengte en behandeling. Zo kunnen we voor iedereen de juiste tijd, zorg en kwaliteit garanderen.';

export const prijslijst: PriceList[] = [
  {
    id: 'dames',
    title: 'Dames',
    description: uitlegPrijzen,
    items: [
      { name: 'Snit', price: ['€ 28,00 – € 32,00'] },
      { name: 'Snit + wassen', price: ['€ 32,00 – € 36,00'] },
      { name: 'Snit + handdrogen', price: ['€ 39,00 – € 52,00'] },
      { name: 'Brushing', price: ['€ 28,00 – € 32,00 – € 41,00 – € 51,00'] },
      { name: 'Brushing + snit', price: ['€ 49,00 – € 60,00 – € 68,00 – € 80,00'] },
      { name: 'Kleuring', price: ['€ 44,00 – € 46,00'] },
      { name: 'Tijdelijke kleuring', price: ['€ 42,00'] },
      { name: 'Ontkleuren', price: ['Uitgroei (< 2cm): € 41,00', 'Uitgroei (> 2cm): € 46,00', 'Volledig: € 66,00'] },
      { name: 'Balayage spatolat', price: ['€ 43,00 – € 56,00 – € 70,00'] },
      {
        name: 'Balayage folies',
        price: ['€ 45,00 – € 56,00 – € 70,00 € 83,00 – € 94,00 – € 110,00', 'Prijs naargelang de hoeveelheid lokken'],
      },
      { name: '+ Toner (1/2 dosis – 1 dosis)', price: ['€ 21,00 – € 28,00'] },
      { name: 'Verzorging', price: ['€ 6 – € 9'] },
      { name: 'Permanent + snit + styling (all-in)', price: ['€ 93,00 – € 99,00 – € 113,00'] },
      { name: 'Watergolf', price: ['€ 31,00'] },
      { name: 'Watergolf + snit', price: ['€ 53,00'] },
      { name: 'Opsteken', price: ['€ 20,00 – € 27,00 – € 39,00 – € 63,00'] },
    ],
  },
  {
    id: 'heren',
    title: 'Heren',
    description: uitlegPrijzen,
    items: [
      { name: 'Snit (kleine bijwerking)', price: ['€ 22,00'] },
      { name: 'Snit', price: ['€ 25,00 – € 28,00'] },
      { name: 'Snit + wassen', price: ['€ 26,00 – € 25,00 – € 32,00'] },
      { name: 'Snit + wassen + drogen', price: ['€ 32,00'] },
    ],
  },
  {
    id: 'kinderkapsel',
    title: 'Kinderkapsel',
    items: [
      { name: '0 – 3 jaar', price: ['€ 15,00'] },
      { name: '3 – 9 jaar', price: ['€ 21,00'] },
    ],
  },
  {
    id: 'zonnebank',
    title: 'Zonnebank',
    items: [
      { name: 'Per beurt', price: ['€ 14,00'] },
      { name: 'Abonnement', price: ['€ 120,00'] },
    ],
  },
  {
    id: 'krullen',
    title: 'Krullen',
    description:
      'De behandelingen met verschillende prijzen zijn steeds in functie van dikte en lengte van het haar. Onze prijs is gebaseerd op de tijd en het product dat nodig is voor elk kapsel.',
    items: [
      { name: 'Deluxe (knippen + wassen + verzorging + stijlen)', price: ['€ 90,00'] },
      { name: 'Basic (knippen + wassen + verzorging)', price: ['€ 45,00 – € 70,00'] },
      { name: 'Behandeling all-in Olaplex (detox + wassen + knippen + leave-in + stijlen)', price: ['€ 170,00'] },
      { name: 'Diep verzorgende Olaplex', price: ['€ 80,00'] },
    ],
  },
];
