import { extras, sizes, type CupSelection, type PricedOption } from '../../data/cup-options';
import { blendedFlavor, toggleExtra } from './order';

const OPTION_GROUPS = ['base', 'blend', 'extras', 'size'] as const;
export type OptionGroup = (typeof OPTION_GROUPS)[number];

/** Value of the "no second fruit" button. */
export const NO_BLEND = 'none';

/** Reads the id of an option from the markup, checking that it exists in the data. */
function parseId<Id extends string>(options: readonly PricedOption<Id>[], value: string): Id {
  const option = options.find(({ id }) => id === value);
  if (!option) throw new Error(`Unknown option: ${value}`);
  return option.id;
}

export function parseGroup(value: string): OptionGroup {
  const group = OPTION_GROUPS.find((name) => name === value);
  if (!group) throw new Error(`Unknown option group: ${value}`);
  return group;
}

/** Returns the selection after pressing a button of the builder. */
export function selectOption(
  selection: CupSelection,
  group: OptionGroup,
  value: string,
): CupSelection {
  switch (group) {
    case 'base':
      return { ...selection, base: Number(value) };
    case 'blend':
      return { ...selection, blend: value === NO_BLEND ? null : Number(value) };
    case 'extras':
      return toggleExtra(selection, parseId(extras, value));
    case 'size':
      return { ...selection, size: parseId(sizes, value) };
  }
}

export function isOptionSelected(
  selection: CupSelection,
  group: OptionGroup,
  value: string,
): boolean {
  switch (group) {
    case 'base':
      return selection.base === Number(value);
    case 'blend':
      // Mixing a fruit with itself is the same as not mixing it.
      return blendedFlavor(selection) ? selection.blend === Number(value) : value === NO_BLEND;
    case 'extras':
      return selection.extras.some((id) => id === value);
    case 'size':
      return selection.size === value;
  }
}
