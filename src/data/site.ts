export interface NavLink {
  label: string;
  /** Id of a section of the page, with the leading `#`. */
  href: `#${string}`;
}

export interface Site {
  /** Brand name, shown in the header. */
  brand: string;
  /** Browser tab and social title. Also the main heading for screen readers. */
  title: string;
  /** Summary for search engines and link previews. */
  description: string;
  navigation: readonly NavLink[];
  footer: string;
}

export const site: Site = {
  brand: 'Pulpa',
  title: 'Pulpa, barra de jugos',
  description:
    'Demo de página web animada para una barra de jugos inventada: elige una fruta, mira cómo se sirve el jugo y arma tu vaso.',
  navigation: [
    { label: 'Carta', href: '#menu' },
    { label: 'Arma tu vaso', href: '#builder' },
    { label: 'Antojos', href: '#cravings' },
  ],
  footer: 'Demostración con marca, textos y precios de ejemplo.',
};
