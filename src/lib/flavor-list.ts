import { flavors, type Flavor } from '../data/flavors';

/** Keeps a position inside the list, so "next" after the last flavor is the first one. */
export function wrapFlavor(position: number): number {
  return ((position % flavors.length) + flavors.length) % flavors.length;
}

export function getFlavor(position: number): Flavor {
  const flavor = flavors[wrapFlavor(position)];
  if (!flavor) throw new Error('Add at least one flavor to src/data/flavors.ts');
  return flavor;
}

/** `0` → `01`, as shown on the cover. */
export function flavorNumber(position: number): string {
  return String(position + 1).padStart(2, '0');
}
