import { AppConfig as config } from './AppConfig';

export function schema(path: string, title: string, description: string) {
  const home = `${config.origin}/`;
  const url = config.origin + path;
  const company = { '@id': `${home}#organization` };
  const website = { '@id': `${home}#website` };
  const areaServed = ['Hunedoara', 'Alba'].map((name) => ({
    '@type': 'AdministrativeArea',
    name: `Județul ${name}`,
  }));
  const services = Object.entries(config.services)
    .filter(([route]) => path === '/' || path === route)
    .map(([route, name]) => ({
      '@type': 'Service',
      '@id': `${config.origin + route}#service`,
      url: config.origin + route,
      name,
      provider: company,
      areaServed,
    }));
  const about = path === config.about;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        ...company,
        name: config.siteName,
        legalName: 'Localevo SRL',
        taxID: '55406597',
        identifier: {
          '@type': 'PropertyValue',
          propertyID: 'Registrul Comerțului',
          value: 'J2026049267002',
        },
        url: home,
        logo: `${home}assets/images/localevo-logo.svg`,
        email: 'contact@localevo.ro',
        telephone: '+40764804090',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Aleea Liliacului, nr. 4',
          addressLocality: 'Petroșani',
          addressRegion: 'Hunedoara',
          postalCode: '332040',
          addressCountry: 'RO',
        },
        areaServed,
        sameAs: [
          'https://www.facebook.com/localevohd',
          'https://www.instagram.com/localevo.ro',
          'https://www.linkedin.com/company/localevo',
        ],
      },
      {
        '@type': 'WebSite',
        ...website,
        url: home,
        name: config.siteName,
        inLanguage: config.language,
        publisher: company,
      },
      {
        '@type': about ? 'AboutPage' : 'WebPage',
        '@id': `${url}#page`,
        url,
        name: title,
        description,
        inLanguage: config.language,
        isPartOf: website,
        publisher: company,
        mainEntity: about || path === '/' ? company : undefined,
        about: services.length
          ? services.map((item) => ({ '@id': item['@id'] }))
          : company,
      },
      ...services,
    ],
  };
}
