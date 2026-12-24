import site from './site.json';

export const AppConfig = {
  ...site,
  siteName: 'Localevo',
  title: 'Localevo | Dezvoltăm împreună afacerile locale.',
  description:
    'Prezență online, marketing, digitalizare și organizare pentru afacerile mici din județele Hunedoara și Alba. Descoperă serviciile Localevo.',
  locale: 'ro_RO',
  language: 'ro',
  image: '/assets/images/localevo-og.png',
  imageAlt: 'Localevo – Dezvoltăm împreună afacerile locale.',
};

export const indexedPages = ['/', ...Object.keys(site.services), site.about];
