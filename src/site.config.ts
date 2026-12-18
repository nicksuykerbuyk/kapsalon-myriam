/**
 * Alle klantgegevens op één plek.
 * De prijslijst staat apart in src/data/prijslijst.ts.
 */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  url: 'https://kapsalonmyriam.be',
  /** workers.dev-adres van de Worker; de automatische klikronde test hier zolang de site niet live is */
  previewUrl: 'https://kapsalon-myriam.nick-c6f.workers.dev',
  name: 'Kapsalon Myriam',
  /** Standaard SEO-omschrijving, per pagina te overschrijven */
  description:
    'Welkom bij Kapsalon Myriam Raymakers in Essen — waar vakmanschap, de nieuwste trends en persoonlijke service samenkomen voor een look die bij je past.',
  locale: 'nl-BE',
  /** Standaard deelafbeelding (1200×630) in /public */
  ogImage: '/og-image.jpg',

  contact: {
    email: 'knippenenfohnen@gmail.com',
    phone: '03 667 60 89',
    /** WhatsApp (en sms) */
    whatsapp: '0478 46 68 11',
    address: {
      street: "Over d'Aa 107",
      postalCode: '2910',
      city: 'Essen',
      country: 'BE',
    },
    vat: '',
  },

  /** Openingsuren, in deze volgorde getoond in de footer en op de contactpagina */
  openingHours: [
    { day: 'Maandag', hours: '13:00 – 18:00' },
    { day: 'Dinsdag', hours: '08:30 – 12:00 & 13:00 – 17:30' },
    { day: 'Woensdag', hours: '08:30 – 12:00 & 13:00 – 16:00' },
    { day: 'Donderdag', hours: '08:30 – 12:00 & 13:00 – 17:30' },
    { day: 'Vrijdag', hours: '08:30 – 12:00 & 13:00 – 17:30' },
    { day: 'Zaterdag', hours: '08:30 – 13:00' },
    { day: 'Zondag', hours: 'Gesloten' },
  ],

  /** Score op Google, getoond op de contactpagina. Leeg = niet tonen. */
  googleRating: '4.7',

  /**
   * Tijdelijk bericht op de homepage (bv. sluitingsdagen).
   * Verdwijnt vanzelf na de datum bij `until` (JJJJ-MM-DD). Zet op null als er geen bericht is.
   */
  notice: {
    title: 'Attentie',
    until: '2027-01-02',
    paragraphs: [
      'Lieve klanten,',
      'We zijn gesloten op 25 en 26 december<br />& 1 en 2 januari.',
      'We wensen jullie prettige feestdagen!',
      'Veel geluk, liefde, gezelligheid en een goede gezondheid voor 2027!',
      'Met vriendelijke groeten,<br />Myriam & Cindy',
    ],
  } as { title: string; until: string; paragraphs: string[] } | null,

  /** Hoofdmenu. Volgorde = volgorde in de header. */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Over ons', href: '/over/' },
    { label: 'Prijslijst', href: '/prijslijst/' },
    { label: 'Producten', href: '/producten/' },
    { label: 'Foto’s', href: '/fotos/' },
    { label: 'Contact', href: '/contact/' },
  ],

  /** Knop rechts in de header (optioneel, zet op null om te verbergen) */
  headerCta: { label: 'Afspraak maken', href: '/contact/' } as { label: string; href: string } | null,

  socials: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },

  /**
   * Bezoekersstatistieken gebeuren via Cloudflare Web Analytics (zonder cookies,
   * automatisch ingevoegd door Cloudflare). Google Analytics wordt niet gebruikt:
   * daardoor is er ook geen cookiebanner.
   */
  analytics: {
    ga4Id: '',
    /** Meta-pixel-id. Ook de CSP in public/_headers aanvullen (zie CookieBanner.astro). */
    metaPixelId: '',
  },

  /**
   * Privacyverklaring: wordt automatisch opgebouwd uit de instellingen hierboven.
   * Hier alleen aanvullen wat niet af te leiden is.
   */
  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-11',
    /** Ingesloten inhoud via <Embed> (laadt pas na een klik): 'youtube' en/of 'maps' */
    embeds: [] as ('youtube' | 'maps')[],
    /** Extra diensten die persoonsgegevens verwerken (bv. een boekingstool, ingesloten YouTube-video's) */
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;
