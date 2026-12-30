import type { Flavor } from '../../data/flavors';
import { flavorTheme } from '../../lib/theme';

export function applyFlavorTheme(element: HTMLElement, flavor: Flavor): void {
  for (const [property, value] of Object.entries(flavorTheme(flavor))) {
    element.style.setProperty(property, value);
  }
}
