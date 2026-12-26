type ContactButtonProps = { inHero?: boolean };

const ContactButton = ({ inHero = false }: ContactButtonProps) => (
  <a
    id={inHero ? 'hero-contact' : undefined}
    href="#contact"
    className={`flex h-9 shrink-0 items-center justify-center self-center whitespace-nowrap rounded-[10px] bg-gradient-to-br from-[#FF751F] to-[#FF9852] px-4 text-xs font-medium text-slate-900 hover:from-[#F46A1B] hover:to-[#FF893D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9852] min-[360px]:px-7 min-[360px]:text-sm ${inHero ? 'ml-1 min-[360px]:ml-3 md:!ml-0' : ''}`}
  >
    Hai să discutăm!
  </a>
);

export { ContactButton };
