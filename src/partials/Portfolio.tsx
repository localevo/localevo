import { Section } from 'astro-boilerplate-components';

const Portfolio = () => (
  <Section title={<h2 className="text-white">Proiecte realizate</h2>}>
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      <a
        className="hover:translate-y-1"
        href="https://cabana2si1vis.ro/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="overflow-hidden rounded-md bg-slate-800">
          <div className="aspect-h-2 aspect-w-3">
            <img
              className="h-full w-full object-cover object-center"
              src="/assets/images/cabana2si1vis-preview.webp"
              alt="Cabana 2 și 1 vis"
              width={1339}
              height={633}
              loading="lazy"
            />
          </div>
          <div className="px-3 pb-6 pt-4 text-center">
            <h3 className="text-xl font-semibold">Cabana 2 și 1 vis</h3>
            <div className="mt-1 text-xs text-gray-400">Proiect local</div>
            <div className="mt-2 text-sm text-gray-300">
              O prezență digitală pusă într-un sistem coerent: Website, Google
              Business Profile și Social Media.
            </div>
          </div>
        </div>
      </a>
    </div>
  </Section>
);

export { Portfolio };
