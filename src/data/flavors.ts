export interface FlavorColors {
  /** Bright center of the background gradient. */
  glow: string;
  /** Dark edge of the background gradient. */
  shade: string;
  /** Text color over the background. */
  ink: string;
  /** Color of the giant word behind the fruit. */
  word: string;
  /** Color of the liquid: wave edge, drops and glass. */
  juice: string;
}

export interface Flavor {
  /**
   * Base name of its four photos in `src/assets/images`: `orange` reads `orange.webp`,
   * `orange-mini.webp`, `orange-blurred.webp` and `orange-backdrop.webp`.
   */
  image: string;
  /** Giant word behind the fruit. Keep it short, 8 letters at most. */
  word: string;
  /** Full product name, for the cover and the menu. */
  name: string;
  /** One-word name, for the builder options and the order text. */
  shortName: string;
  /** One sentence about the juice. */
  description: string;
  /** Price in the currency of `src/lib/price.ts`. */
  price: number;
  colors: FlavorColors;
}

/** The menu. The first flavor is the one shown when the page opens. */
export const flavors: readonly Flavor[] = [
  {
    image: 'orange',
    word: 'Sol',
    name: 'Naranja entera',
    shortName: 'Naranja',
    description: 'Naranja agria y dulce, exprimida al momento.',
    price: 180,
    colors: {
      glow: '#ff9427',
      shade: '#d64700',
      ink: '#381200',
      word: '#fff1d6',
      juice: '#ff9a0f',
    },
  },
  {
    image: 'watermelon',
    word: 'Fresca',
    name: 'Sandía con menta',
    shortName: 'Sandía',
    description: 'Fría, ligera y con hojas de menta recién cortada.',
    price: 195,
    colors: {
      glow: '#1c7a4a',
      shade: '#06291b',
      ink: '#effbe9',
      word: '#ff6672',
      juice: '#ff4a5c',
    },
  },
  {
    image: 'lime',
    word: 'Ácido',
    name: 'Limón criollo',
    shortName: 'Limón',
    description: 'Limón verde, poca azúcar y mucho hielo.',
    price: 160,
    colors: {
      glow: '#eef7a6',
      shade: '#a9cf3a',
      ink: '#1d3000',
      word: '#3a6200',
      juice: '#d3e86a',
    },
  },
  {
    image: 'dragon-fruit',
    word: 'Salvaje',
    name: 'Pitahaya',
    shortName: 'Pitahaya',
    description: 'Dulce y suave, con las semillas enteras.',
    price: 240,
    colors: {
      glow: '#ee2b8c',
      shade: '#86064a',
      ink: '#fff3f9',
      word: '#ffd3e8',
      juice: '#ff5fae',
    },
  },
  {
    image: 'kiwi',
    word: 'Verde',
    name: 'Kiwi',
    shortName: 'Kiwi',
    description: 'Punzante al principio, dulce al final.',
    price: 220,
    colors: {
      glow: '#7a5128',
      shade: '#29170a',
      ink: '#f8f3d6',
      word: '#b9e53f',
      juice: '#93c926',
    },
  },
];
