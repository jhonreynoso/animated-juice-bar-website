import type { Flavor } from '../../data/flavors';
import { flavorNumber, getFlavor } from '../../lib/flavor-list';
import { flavorPhotoAlt, getFlavorPhoto } from '../../lib/images';
import { find, findAllHtml, findHtml, setPressed } from '../lib/dom';
import { emit } from '../lib/page-events';
import { applyFlavorTheme } from '../lib/theme';
import { createFloatingPieces, type FloatingPieces } from './floating-pieces';
import { renderWord } from './letters';

export interface HeroView {
  root: HTMLElement;
  word: HTMLElement;
  fruit: HTMLElement;
  disc: HTMLElement;
  /** Number, name and description: they leave and come back one after the other. */
  infoLines: HTMLElement[];
  pieces: FloatingPieces;
  options: HTMLElement[];
}

export function createHeroView(root: HTMLElement): HeroView {
  return {
    root,
    word: findHtml(root, '[data-word]'),
    fruit: findHtml(root, '[data-fruit]'),
    disc: findHtml(root, '[data-disc]'),
    infoLines: findAllHtml(root, '[data-info-line]'),
    pieces: createFloatingPieces(findHtml(root, '[data-pieces]')),
    options: findAllHtml(root, '[data-flavor-option]'),
  };
}

export function markSelected({ options }: HeroView, position: number): void {
  options.forEach((option, i) => {
    setPressed(option, i === position);
  });
}

/** Changes the colors and texts, and tells the rest of the page. Returns the new letters. */
export function paintFlavor(view: HeroView, position: number): HTMLElement[] {
  const flavor = getFlavor(position);
  applyFlavorTheme(document.documentElement, flavor);
  findHtml(view.root, '[data-flavor-number]').textContent = flavorNumber(position);
  findHtml(view.root, '[data-flavor-name]').textContent = flavor.name;
  findHtml(view.root, '[data-flavor-description]').textContent = flavor.description;
  view.pieces.showFlavor(flavor);
  emit('flavor:changed', position);
  return renderWord(view.word, flavor.word);
}

/** Adds the photo of a flavor over the current one. */
export function stackPhoto(view: HeroView, flavor: Flavor) {
  const current = find(view.disc, 'img', HTMLImageElement);
  const next = current.cloneNode() as HTMLImageElement;
  next.src = getFlavorPhoto(flavor).src;
  next.alt = flavorPhotoAlt(flavor);
  current.after(next);
  return { current, next };
}
