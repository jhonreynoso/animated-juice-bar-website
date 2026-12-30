import type { Flavor } from '../../data/flavors';
import { applyFlavorTheme } from './theme';

/** Puts a backdrop of another flavor on top of the current one, hidden until its clip grows. */
export function stackBackdrop(current: HTMLElement, flavor: Flavor): HTMLElement {
  const next = current.cloneNode() as HTMLElement;
  applyFlavorTheme(next, flavor);
  next.style.clipPath = 'circle(0)';
  current.after(next);
  return next;
}
