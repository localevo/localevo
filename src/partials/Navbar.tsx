import {
  NavbarTwoColumns,
  NavMenu,
  NavMenuItem,
  Section,
} from 'astro-boilerplate-components';

const Navbar = () => (
  <Section>
    <NavbarTwoColumns>
      <a href="/">
        <div className="flex items-center">
          <img
            className="mr-1 h-auto"
            src="/assets/images/localevo-logo.svg"
            alt="Localevo"
            width={160}
            height={64}
          />
        </div>
      </a>

      <NavMenu>
        <NavMenuItem href="/despre-noi/">Despre noi</NavMenuItem>
        <NavMenuItem href="/#servicii">Servicii</NavMenuItem>
        <NavMenuItem href="/#contact">Contact</NavMenuItem>
      </NavMenu>
    </NavbarTwoColumns>
  </Section>
);

export { Navbar };
