export type ExtraId = 'ice' | 'mint' | 'chia' | 'slice';
export type SizeId = 'medium' | 'large';

export interface PricedOption<Id extends string> {
  /** Links the option to the drawing of the cup. */
  id: Id;
  label: string;
  /** Added to the price of the juice. Use 0 for "included". */
  surcharge: number;
}

export interface CupSelection {
  /** Position of the main fruit in `flavors`. */
  base: number;
  /** Position of the second fruit in `flavors`, or `null` for a single-fruit juice. */
  blend: number | null;
  extras: readonly ExtraId[];
  size: SizeId;
}

export const extras: readonly PricedOption<ExtraId>[] = [
  { id: 'ice', label: 'Hielo', surcharge: 0 },
  { id: 'mint', label: 'Menta', surcharge: 15 },
  { id: 'chia', label: 'Chía', surcharge: 25 },
  { id: 'slice', label: 'Rodaja en el borde', surcharge: 20 },
];

export const sizes: readonly PricedOption<SizeId>[] = [
  { id: 'medium', label: 'Mediano', surcharge: 0 },
  { id: 'large', label: 'Grande', surcharge: 60 },
];

/** Added to the price when a second fruit is mixed in. */
export const BLEND_SURCHARGE = 50;

/** The cup shown when the page opens. */
export const defaultSelection: CupSelection = {
  base: 0,
  blend: 1,
  extras: ['ice', 'slice'],
  size: 'medium',
};

export const cupCopy = {
  title: 'Tu vaso, tus reglas',
  baseLegend: 'Fruta',
  blendLegend: 'Mézclala con',
  noBlendLabel: 'Nada más',
  extrasLegend: 'Ponle',
  sizeLegend: 'Tamaño',
  orderButton: 'Preparar mi pedido',
  drawingLabel: 'Así queda tu vaso',
} as const;
