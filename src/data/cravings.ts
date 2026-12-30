export interface Craving {
  /** One huge word in the list. */
  word: string;
  /** Position in `flavors` of the juice it suggests. */
  flavor: number;
}

export const cravingsCopy = {
  title: '¿Qué se te antoja?',
  button: 'Ver en la portada',
} as const;

/** The first one is selected when the page opens. */
export const cravings: readonly [Craving, ...Craving[]] = [
  { word: 'Dulce', flavor: 0 },
  { word: 'Ligero', flavor: 1 },
  { word: 'Ácido', flavor: 2 },
  { word: 'Suave', flavor: 3 },
  { word: 'Punzante', flavor: 4 },
];
