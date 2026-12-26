import './HeroType.css';

import { HeroAvatar, Section } from 'astro-boilerplate-components';

import { ContactButton } from './ContactButton';

const steps = [
  {
    title: 'Discutăm.',
    description: 'Înțelegem afacerea și nevoile tale.',
  },
  {
    title: 'Planificăm.',
    description: 'Stabilim împreună soluțiile potrivite.',
  },
  {
    title: 'Implementăm.',
    description: 'Transformăm soluțiile în rezultate concrete.',
  },
  {
    title: 'Oferim suport.',
    description: 'Rămânem alături de afacerea ta.',
  },
];

const Hero = () => (
  <Section>
    <HeroAvatar
      title={<>Dezvoltăm împreună afacerile locale.</>}
      description={
        <>
          Soluții adaptate pentru afacerile mici din județele Hunedoara și Alba,
          ce ajută la îmbunătățirea{' '}
          <a
            className="font-semibold hover:underline"
            href="/servicii/prezenta-online/"
          >
            vizibilității online
          </a>
          , eficientizarea{' '}
          <a
            className="font-semibold hover:underline"
            href="/servicii/organizare/"
          >
            organizării
          </a>{' '}
          și reducerea timpului alocat sarcinilor administrative prin{' '}
          <a
            className="font-semibold hover:underline"
            href="/servicii/digitalizare/"
          >
            digitalizarea
          </a>{' '}
          activitaților de zi cu zi.{' '}
        </>
      }
      avatar={
        <div className="hero-carousel">
          <div className="hero-type">
            <label className="hero-motion">
              <input type="checkbox" aria-label="Animația etapelor este oprită" />
              <span aria-hidden="true">Spațiu · Oprește animația</span>
              <span aria-hidden="true">Spațiu · Reia animația</span>
            </label>
            <ol aria-label="Pașii colaborării" role="list">
              {steps.map(({ title, description }) => (
                <li key={title}>
                  <strong>{title}</strong>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      }
      socialButtons={
        <div className="contents md:flex md:w-full md:justify-between">
          <div className="contents md:flex md:gap-1">
            <a
              href="https://www.facebook.com/localevohd"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                width={48}
                height={48}
                className="h-12 w-12 hover:translate-y-1"
                src="/assets/images/facebook-icon.webp"
                srcSet="/assets/images/facebook-icon-64.webp 64w, /assets/images/facebook-icon.webp 144w"
                sizes="48px"
                alt="Facebook"
              />
            </a>
            <a
              href="https://www.instagram.com/localevo.ro"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                width={48}
                height={48}
                className="h-12 w-12 hover:translate-y-1"
                src="/assets/images/instagram-icon.webp"
                srcSet="/assets/images/instagram-icon-64.webp 64w, /assets/images/instagram-icon.webp 144w"
                sizes="48px"
                alt="Instagram"
              />
            </a>
            <a
              href="https://www.linkedin.com/company/localevo"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                width={48}
                height={48}
                className="h-12 w-12 hover:translate-y-1"
                src="/assets/images/linkedin-icon.webp"
                srcSet="/assets/images/linkedin-icon-64.webp 64w, /assets/images/linkedin-icon.webp 144w"
                sizes="48px"
                alt="LinkedIn"
              />
            </a>
          </div>
          <ContactButton inHero />
        </div>
      }
    />
  </Section>
);

export { Hero };
