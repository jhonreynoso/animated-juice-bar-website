import {
  BLEND_SURCHARGE,
  extras,
  sizes,
  type CupSelection,
  type ExtraId,
  type PricedOption,
  type SizeId,
} from '../../data/cup-options';
import type { Flavor } from '../../data/flavors';
import { getFlavor } from '../../lib/flavor-list';
import { formatPrice } from '../../lib/price';

/** The second fruit, or `null` when there is none or it is the same as the first one. */
export function blendedFlavor({ base, blend }: CupSelection): Flavor | null {
  return blend === null || blend === base ? null : getFlavor(blend);
}

function selectedSize({ size }: CupSelection): PricedOption<SizeId> {
  const option = sizes.find(({ id }) => id === size);
  if (!option) throw new Error(`Unknown size: ${size}`);
  return option;
}

function selectedExtras(selection: CupSelection): PricedOption<ExtraId>[] {
  return extras.filter(({ id }) => selection.extras.includes(id));
}

export function toggleExtra(selection: CupSelection, id: ExtraId): CupSelection {
  const isSelected = selection.extras.includes(id);
  return {
    ...selection,
    extras: isSelected
      ? selection.extras.filter((extra) => extra !== id)
      : [...selection.extras, id],
  };
}

export function orderTotal(selection: CupSelection): number {
  const extrasPrice = selectedExtras(selection).reduce((sum, { surcharge }) => sum + surcharge, 0);
  return (
    getFlavor(selection.base).price +
    (blendedFlavor(selection) ? BLEND_SURCHARGE : 0) +
    extrasPrice +
    selectedSize(selection).surcharge
  );
}

export function orderText(selection: CupSelection): string {
  const size = selectedSize(selection).label.toLowerCase();
  const base = getFlavor(selection.base).shortName.toLowerCase();
  const blend = blendedFlavor(selection)?.shortName.toLowerCase();
  const extrasList = selectedExtras(selection).map(({ label }) => label.toLowerCase());

  const juice = `un jugo ${size} de ${base}${blend ? ` con ${blend}` : ''}`;
  const additions = extrasList.length > 0 ? `, con ${extrasList.join(', ')}` : '';
  const total = formatPrice(orderTotal(selection));
  return `Hola, quiero ${juice}${additions}. Total: ${total}. (Demostración: no se envió nada.)`;
}
