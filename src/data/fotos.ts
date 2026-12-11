/**
 * Alle foto's van het salon, met omschrijving.
 * `galerij` is de volgorde van de fotogalerij (zoals op de vorige site).
 */
import type { ImageMetadata } from 'astro';
import foto1 from '../assets/foto/foto-1.jpg';
import foto2 from '../assets/foto/foto-2.jpg';
import foto3 from '../assets/foto/foto-3.jpg';
import foto4 from '../assets/foto/foto-4.jpg';
import foto5 from '../assets/foto/foto-5.jpg';
import foto6 from '../assets/foto/foto-6.jpg';
import foto7 from '../assets/foto/foto-7.jpg';
import foto8 from '../assets/foto/foto-8.jpg';
import foto9 from '../assets/foto/foto-9.jpg';
import foto10 from '../assets/foto/foto-10.jpg';
import foto11 from '../assets/foto/foto-11.jpg';
import foto12 from '../assets/foto/foto-12.jpg';
import foto13 from '../assets/foto/foto-13.jpg';
import foto14 from '../assets/foto/foto-14.jpg';
import foto15 from '../assets/foto/foto-15.jpg';
import foto16 from '../assets/foto/foto-16.jpg';
import foto17 from '../assets/foto/foto-17.jpg';
import foto18 from '../assets/foto/foto-18.jpg';
import foto19 from '../assets/foto/foto-19.jpg';
import foto20 from '../assets/foto/foto-20.jpg';

export interface Foto {
  src: ImageMetadata;
  alt: string;
}

export const fotos = {
  winkelrek: { src: foto1, alt: 'Kast met professionele haarverzorgingsproducten in het salon' },
  kapstoelen: { src: foto2, alt: 'Kapstoelen met spiegels in het salon' },
  wasplaatsen: { src: foto3, alt: 'Wasplaatsen in Kapsalon Myriam' },
  inkom: { src: foto4, alt: 'Wachtruimte en inkom van het salon' },
  knippen: { src: foto5, alt: 'Kapster werkt een kapsel bij met een kam' },
  fohnen: { src: foto6, alt: 'Kapster föhnt het haar van een klant' },
  krullen: { src: foto7, alt: 'Kapster brengt een klant in model met de föhn' },
  uithangbord: { src: foto8, alt: 'Uithangbord van Haarsalon Myriam Raymakers' },
  lachen: { src: foto9, alt: 'Myriam en Cindy lachend aan het werk in het salon' },
  scharen: { src: foto10, alt: 'Myriam en Cindy met hun scharen' },
  koffie: { src: foto11, alt: 'Koffietassen klaar voor de klanten' },
  team: { src: foto12, alt: 'Myriam en Cindy aan de wasplaatsen' },
  kleurstalen: { src: foto13, alt: 'Myriam en Cindy bekijken samen een kleurenboek' },
  telefoon: { src: foto14, alt: 'Afspraak maken aan de balie van het salon' },
  zonnebank: { src: foto15, alt: 'De zonnebank in het salon' },
  kleuren: { src: foto16, alt: 'Kapster brengt haarkleuring aan aan de wasbak' },
  snit: { src: foto17, alt: 'Kapster knipt het haar van een klant' },
  aanHetWerk: { src: foto18, alt: 'Twee kapsters aan het werk bij een klant' },
  welkom: { src: foto19, alt: 'Kapster in het salon' },
  gevel: { src: foto20, alt: 'Gevel van Kapsalon Myriam Raymakers in Essen' },
} satisfies Record<string, Foto>;

export const galerij: Foto[] = [
  fotos.gevel,
  fotos.welkom,
  fotos.aanHetWerk,
  fotos.snit,
  fotos.kleuren,
  fotos.zonnebank,
  fotos.telefoon,
  fotos.fohnen,
  fotos.krullen,
  fotos.uithangbord,
  fotos.lachen,
  fotos.scharen,
  fotos.koffie,
  fotos.kapstoelen,
  fotos.wasplaatsen,
  fotos.inkom,
  fotos.knippen,
  fotos.kleurstalen,
  fotos.team,
  fotos.winkelrek,
];
