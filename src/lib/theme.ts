import type { Flavor } from '../data/flavors';
import { getFlavorPhoto } from './images';

/** CSS custom properties that paint an element, and everything inside it, with a flavor. */
export function flavorTheme(flavor: Flavor): Record<string, string> {
  return {
    '--glow': flavor.colors.glow,
    '--shade': flavor.colors.shade,
    '--ink': flavor.colors.ink,
    '--word': flavor.colors.word,
    '--juice': flavor.colors.juice,
    '--texture': `url("${getFlavorPhoto(flavor, 'backdrop').src}")`,
  };
}
