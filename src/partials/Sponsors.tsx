import { Section } from 'astro-boilerplate-components';

const toolRows = [
  [
    {
      name: 'Google Business Profile',
      href: 'https://www.google.com/business/',
      logo: 'google-business-profile-logo.svg',
      description:
        'Crește vizibilitatea afacerii tale în Google și Google Maps.',
    },
    {
      name: 'WhatsApp Business',
      href: 'https://business.whatsapp.com/',
      logo: 'whatsapp-business-logo.webp',
      description: 'Simplifică și eficientizează comunicarea cu clienții.',
    },
    {
      name: 'Canva',
      href: 'https://www.canva.com/',
      logo: 'canva-logo.svg',
      description: 'Creează materiale de promovare cu aspect profesional.',
    },
  ],
  [
    {
      name: 'Setmore',
      href: 'https://www.setmore.com/',
      logo: 'setmore-logo-white.svg',
      description: 'Gestionează simplu programările și rezervările online.',
    },
    {
      name: 'Trello',
      href: 'https://trello.com/',
      logo: 'trello-logo-dark.svg',
      description:
        'Organizează sarcinile și activitățile zilnice ale afacerii.',
    },
    {
      name: 'Oblio',
      href: 'https://www.oblio.eu/',
      logo: 'oblio-logo-white.webp',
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
    <table className="mx-auto w-full max-w-[860px] table-fixed border-collapse">
      <tbody>
        {toolRows.map((row) => (
          <tr className="h-56" key={row[0].name}>
            {row.map(({ name, href, logo, description }) => (
              <td className="border-2 border-slate-700 p-3" key={name}>
                <div className="flex min-h-[198px] flex-col gap-2 text-center md:justify-center">
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    <img
                      className="mx-auto h-[min(6rem,calc(24vw-1rem))] object-contain px-[14%]"
                      src={`/assets/images/${logo}`}
                      loading="lazy"
                      alt={name}
                      width={260}
                      height={224}
                    />
                  </a>
                  <p className="text-[13px] font-normal leading-[1.35] text-gray-300 [overflow-wrap:anywhere] md:min-h-[2.7em]">
                    {description}
                  </p>
                </div>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </Section>
);

export { Sponsors };
