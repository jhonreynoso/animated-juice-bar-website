/** Headings and short texts of each section, in page order. */

export interface SectionCopy {
  title: string;
  text: string;
}

export const menuCopy: SectionCopy = {
  title: 'Cinco frutas, cinco vasos',
  text: 'Cada jugo lleva una sola fruta protagonista. Elige uno y la página entera cambia de color con él.',
};

export const sliceCopy: SectionCopy = {
  title: 'Fruta de verdad se nota',
  text: 'Sigue bajando y saca el gajo. El jugo se estira, gotea y al final se suelta.',
};

export interface PourStep extends SectionCopy {
  /** Frame of the pour sequence (0 to 100) that lights this step up. */
  startFrame: number;
}

export const pourCopy = {
  /** Each entry is a line on desktop. On phones they flow as one sentence. */
  titleLines: ['Del chorro', 'al vaso'],
  canvasLabel: 'Jugo de naranja llenando un vaso',
} as const;

export const pourSteps: readonly PourStep[] = [
  { title: 'Cae', text: 'Se exprime cuando lo pides y va directo al vaso.', startFrame: 2 },
  { title: 'Sube', text: 'Con su pulpa y sus burbujas.', startFrame: 24 },
  { title: 'Listo', text: 'Lleno hasta arriba y recién hecho.', startFrame: 80 },
];

export const closingCopy = {
  titleLines: ['Pídelo', 'bien frío'],
  action: { label: 'Volver a la portada', href: '#hero' },
} as const;
