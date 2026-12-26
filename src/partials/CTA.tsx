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
          className="flex w-4/5 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#FF751F] to-[#FF9852] px-7 py-3 text-center text-sm font-medium text-slate-900 hover:from-[#F46A1B] hover:to-[#FF893D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9852]"
          href="https://wa.me/40764804090"
          target="_blank"
          rel="noopener noreferrer"
        >
          Contactează-ne pe WhatsApp
        </a>
      </div>
    </div>
  </Section>
);

export { CTA };
