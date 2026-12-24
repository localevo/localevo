import './ServiceTags.css';

import { ColorTags, Section, Tags } from 'astro-boilerplate-components';

const services = [
  {
    name: 'Prezență online',
    description:
      'Construim o prezență online profesională, care ajută clienții să descopere și să contacteze afacerea ta.',
    slug: 'prezenta-online',
    tags: [
      [ColorTags.FUCHSIA, 'Website'],
      [ColorTags.LIME, 'Google Business'],
      [ColorTags.SKY, 'Social Media'],
    ],
  },
  {
    name: 'Marketing',
    description:
      'Dezvoltăm soluții de promovare adaptate afacerii tale, pentru a atrage clienți și a crește notorietatea locală.',
    slug: 'marketing',
    tags: [
      [ColorTags.VIOLET, 'Promovare'],
      [ColorTags.EMERALD, 'Identitate vizuală'],
      [ColorTags.YELLOW, 'Conținut'],
    ],
  },
  {
    name: 'Digitalizare',
    description:
      'Implementăm soluții digitale care simplifică activitățile zilnice și reduc timpul alocat sarcinilor administrative.',
    slug: 'digitalizare',
    tags: [
      [ColorTags.FUCHSIA, 'Automatizare'],
      [ColorTags.INDIGO, 'Aplicații'],
      [ColorTags.ROSE, 'Instrumente digitale'],
    ],
  },
  {
    name: 'Organizare',
    description:
      'Îmbunătățim organizarea activităților, gestionarea resurselor și eficiența proceselor interne.',
    slug: 'organizare',
    tags: [
      [ColorTags.VIOLET, 'Planificare'],
      [ColorTags.EMERALD, 'Procese'],
      [ColorTags.YELLOW, 'Eficiență'],
    ],
  },
] as const;

const serviceUrl = (slug: string) => `/servicii/${slug}/`;

const ProjectList = () => (
  <Section
    title={
      <h2 id="servicii" className="text-white">
        Serviciile Localevo
      </h2>
    }
  >
    <div className="flex flex-col gap-6">
      {services.map(({ name, description, slug, tags }) => (
        <div
          key={slug}
          className="flex flex-col items-center gap-x-8 rounded-md bg-slate-800 p-3 md:flex-row"
        >
          <div className="shrink-0">
            <a href={serviceUrl(slug)}>
              <img
                className="h-[7.2rem] w-[7.2rem] hover:translate-y-1"
                src={`/assets/images/service-${slug}.webp`}
                srcSet={`/assets/images/service-${slug}-128.webp 128w, /assets/images/service-${slug}.webp 256w`}
                sizes="115px"
                alt={name}
                width={256}
                height={256}
                loading="lazy"
              />
            </a>
          </div>
          <div>
            <div className="flex flex-col items-center gap-y-2 md:flex-row">
              <a className="hover:text-[#FF751F]" href={serviceUrl(slug)}>
                <h3 className="text-xl font-semibold">{name}</h3>
              </a>
              <div className="service-tags ml-3 flex flex-wrap gap-2">
                {tags.map(([color, label]) => (
                  <Tags color={color} key={label}>
                    {label}
                  </Tags>
                ))}
              </div>
            </div>
            <p className="mt-3 text-gray-300">{description}</p>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export { ProjectList };
