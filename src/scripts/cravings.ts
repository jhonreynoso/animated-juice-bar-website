import { cravings } from '../data/cravings';
import type { Flavor } from '../data/flavors';
import { getFlavor } from '../lib/flavor-list';
import { getFlavorPhoto } from '../lib/images';
import { stackBackdrop } from './lib/backdrop';
import { closestElement, findAllHtml, findHtml, onButtonClick, setPressed } from './lib/dom';
import { gsap } from './lib/gsap';
import { canHover, prefersReducedMotion } from './lib/media';
import { emit } from './lib/page-events';
import { applyFlavorTheme } from './lib/theme';
import { toClipPath, waveOutline, type Point } from './lib/wave';

const WAVE_OVERSHOOT = 1.2;
const WAVE_PHASE_SPEED = 5;
const CHANGE_SEC = 0.85;
const OPTION = '[data-craving]';

/** A list of huge words. Each one changes the fruit and the color of the whole section. */
export function initCravings(section: HTMLElement): void {
  const list = findHtml(section, '[data-craving-list]');
  const plate = findHtml(section, '[data-plate]');
  const description = findHtml(section, '[data-craving-description]');
  const options = findAllHtml(list, OPTION);
  let selected = 0;

  const select = (option: HTMLElement): void => {
    const position = Number(option.dataset.craving);
    const craving = cravings[position];
    if (!craving || position === selected) return;
    selected = position;

    const flavor = getFlavor(craving.flavor);
    options.forEach((other) => {
      setPressed(other, other === option);
    });
    applyFlavorTheme(section, flavor);
    description.textContent = flavor.description;
    changeScene(section, plate, flavor, position);
  };

  onButtonClick(list, OPTION, select);
  list.addEventListener('focusin', (event) => {
    const option = closestElement(event.target, OPTION);
    if (option) select(option);
  });
  if (canHover()) {
    list.addEventListener('pointerover', (event) => {
      const option = closestElement(event.target, OPTION);
      if (option) select(option);
    });
  }
  onButtonClick(section, '[data-show-craving]', () => {
    const craving = cravings[selected];
    if (craving) emit('flavor:requested', craving.flavor);
  });
}

function changeScene(section: HTMLElement, plate: HTMLElement, flavor: Flavor, seed: number): void {
  const oldBackdrops = findAllHtml(section, '[data-backdrop]');
  const oldPhotos = findAllHtml(plate, 'img');
  const backdrop = stackBackdrop(lastOf(oldBackdrops), flavor);
  const photo = stackPlatePhoto(lastOf(oldPhotos), flavor);

  const finish = (): void => {
    backdrop.style.clipPath = '';
    [...oldBackdrops, ...oldPhotos].forEach((element) => {
      element.remove();
    });
  };
  if (prefersReducedMotion()) {
    finish();
    return;
  }

  gsap.killTweensOf(oldPhotos);
  gsap.to(oldPhotos, { scale: 0.3, rotation: 90, opacity: 0, duration: 0.35, ease: 'power2.in' });
  gsap.from(photo, { scale: 0.2, rotation: -200, duration: CHANGE_SEC, ease: 'back.out(1.3)' });
  growBackdrop({ section, plate, backdrop, seed, onComplete: finish });
}

interface BackdropGrowth {
  section: HTMLElement;
  plate: HTMLElement;
  backdrop: HTMLElement;
  /** Gives each word a different wave. */
  seed: number;
  onComplete: () => void;
}

function growBackdrop({ section, plate, backdrop, seed, onComplete }: BackdropGrowth): void {
  const center = centerWithin(section, plate);
  const finalRadius = Math.hypot(section.offsetWidth, section.offsetHeight) * WAVE_OVERSHOOT;
  const growth = { progress: 0 };
  gsap.to(growth, {
    progress: 1,
    duration: CHANGE_SEC,
    ease: 'power2.in',
    onUpdate() {
      const { progress } = growth;
      const outline = waveOutline(
        center,
        progress * finalRadius,
        progress * WAVE_PHASE_SPEED + seed,
      );
      backdrop.style.clipPath = toClipPath(outline);
    },
    onComplete,
  });
}

function stackPlatePhoto(current: HTMLElement, flavor: Flavor): HTMLElement {
  const next = current.cloneNode() as HTMLImageElement;
  next.src = getFlavorPhoto(flavor).src;
  // The current photo may be halfway through its own animation.
  next.removeAttribute('style');
  current.after(next);
  return next;
}

function centerWithin(section: HTMLElement, element: HTMLElement): Point {
  const area = section.getBoundingClientRect();
  const { left, top, width, height } = element.getBoundingClientRect();
  return { x: left - area.left + width / 2, y: top - area.top + height / 2 };
}

function lastOf(elements: HTMLElement[]): HTMLElement {
  const last = elements.at(-1);
  if (!last) throw new Error('Expected at least one element');
  return last;
}
