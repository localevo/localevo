import './HeroCube.css';

import { HeroAvatar, Section } from 'astro-boilerplate-components';

const steps = [
  {
    number: '01',
    title: 'Discutăm',
    description: 'Înțelegem afacerea și nevoile tale.',
  },
  {
    number: '02',
    title: 'Planificăm',
    description: 'Stabilim împreună soluțiile potrivite.',
  },
  {
    number: '03',
    title: 'Implementăm',
    description: 'Transformăm soluțiile în rezultate concrete.',
  },
  {
    number: '04',
    title: 'Oferim suport',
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
          <div className="hero-carousel-stage">
            <ol
              className="hero-carousel-panels"
              aria-label="Pașii colaborării"
              role="list"
            >
              {steps.map(({ number, title, description }) => (
                <li className="hero-carousel-panel" key={number}>
                  <div className="hero-carousel-volume" aria-hidden="true">
                    <span className="hero-carousel-edge--top" />
                    <span className="hero-carousel-edge--right" />
                    <span className="hero-carousel-edge--bottom" />
                    <span className="hero-carousel-edge--left" />
                    <span className="hero-carousel-layer" />
                    <span className="hero-carousel-layer" />
                    <span className="hero-carousel-layer" />
                    <span className="hero-carousel-layer" />
                  </div>
                  <div className="hero-carousel-face rounded-md bg-slate-800 p-3">
                    <div className="hero-carousel-content">
                      <img
                        className="hero-carousel-icon"
                        src={`/assets/images/hero-step-${number}.webp`}
                        srcSet={`/assets/images/hero-step-${number}-96.webp 96w, /assets/images/hero-step-${number}.webp 228w`}
                        sizes="76px"
                        alt=""
                        width={256}
                        height={256}
                      />
                      <strong className="font-semibold">{title}</strong>
                      <p className="font-normal text-gray-300">{description}</p>
                      <div
                        className="hero-carousel-progress"
                        aria-hidden="true"
                      >
                        {steps.map((step) => (
                          <span
                            className={
                              step.number === number
                                ? 'is-current'
                                : 'bg-slate-700'
                            }
                            key={step.number}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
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
          <a
            id="hero-contact"
            href="#contact"
            className="group ml-1 flex shrink-0 cursor-pointer justify-end self-center rounded-full bg-slate-800 p-2 focus-within:ring-2 focus-within:ring-[#FF751F]/50 hover:ring-2 hover:ring-[#FF751F]/50 focus-visible:outline-none min-[360px]:ml-3 min-[360px]:px-4 md:!ml-0"
          >
            <span className="whitespace-nowrap rounded-full bg-gradient-to-br from-[#FF751F] to-[#FF9852] px-2 py-1 text-xs font-medium text-slate-900 group-hover:from-[#F46A1B] group-hover:to-[#FF893D] group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-[#FF9852] min-[360px]:px-3 min-[360px]:text-sm">
              Hai să discutăm!
            </span>
          </a>
        </div>
      }
    />
  </Section>
);

export { Hero };
