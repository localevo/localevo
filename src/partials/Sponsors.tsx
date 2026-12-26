import { Section } from 'astro-boilerplate-components';

import { DigitalTools } from '@/partials/DigitalTools';

const toolRows = [
  [
    {
      name: 'Google Business Profile',
      href: 'https://www.google.com/business/',
      logo: 'google-business-profile-symbol.svg',
      description: 'Crește vizibilitatea afacerii tale în Google și Google Maps.',
    },
    {
      name: 'WhatsApp Business',
      href: 'https://business.whatsapp.com/',
      logo: 'whatsapp-business-logo.webp',
      description: 'Simplifică comunicarea și gestionarea solicitărilor clienților.',
    },
    {
      name: 'Canva',
      href: 'https://www.canva.com/',
      logo: 'canva-logo.svg',
      description: 'Creezi ușor materiale de promovare cu aspect profesional.',
    },
  ],
  [
    {
      name: 'Setmore',
      href: 'https://www.setmore.com/',
      logo: 'setmore-symbol.svg',
      description: 'Gestionezi online programările și rezervările clienților.',
    },
    {
      name: 'Trello',
      href: 'https://trello.com/',
      logo: 'trello-symbol.svg',
      description: 'Organizezi sarcinile și urmărești activitățile zilnice ale afacerii.',
    },
    {
      name: 'Oblio',
      href: 'https://www.oblio.eu/',
      logo: 'oblio-symbol.webp',
      description: 'Simplifică facturarea și gestionarea documentelor fiscale.',
    },
  ],
] as const;

const Sponsors = () => (
  <Section
    title={
      <h2 className="text-white">Instrumente digitale pentru afacerea ta</h2>
    }
  >
    <DigitalTools rows={toolRows} />
  </Section>
);

export { Sponsors };
