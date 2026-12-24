import { Section } from 'astro-boilerplate-components';

const CTA = () => (
  <Section>
    <div
      id="contact"
      className="flex flex-col items-center justify-between gap-6 sm:flex-row"
    >
      <div className="w-full sm:w-7/12">
        <h2 className="text-2xl font-bold text-white">Hai să discutăm!</h2>
        <div className="mt-3 text-gray-300">
          <a className="block hover:underline" href="tel:+40764804090">
            +40 764 804 090
          </a>
          <a
            className="block hover:underline"
            href="mailto:contact@localevo.ro"
          >
            contact@localevo.ro
          </a>
        </div>
      </div>
      <div className="flex w-full justify-end sm:w-5/12">
        <a
          className="group flex w-4/5 cursor-pointer items-center justify-center rounded-full bg-slate-800 px-4 py-2 text-center focus-within:ring-2 focus-within:ring-[#FF751F]/50 hover:ring-2 hover:ring-[#FF751F]/50 focus-visible:outline-none"
          href="https://wa.me/40764804090"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="rounded-full bg-gradient-to-br from-[#FF751F] to-[#FF9852] px-3 py-1 text-sm font-medium text-slate-900 group-hover:from-[#F46A1B] group-hover:to-[#FF893D] group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-[#FF9852]">
            Contactează-ne pe WhatsApp
          </span>
        </a>
      </div>
    </div>
  </Section>
);

export { CTA };
