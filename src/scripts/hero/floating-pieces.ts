import { floatingPieces } from '../../data/decoration';
import type { Flavor } from '../../data/flavors';
import { getFlavorPhoto } from '../../lib/images';
import { find, findAllHtml } from '../lib/dom';
import { gsap } from '../lib/gsap';
import { canHover, prefersReducedMotion } from '../lib/media';

const SWAY_DEG = 50;
const SWAY_PX = 26;
/** Different starting angles, so repeated photos do not look like copies. */
const ANGLE_STEP_DEG = 67;
const PARALLAX_PX = { x: 60, y: 44 } as const;
const WORD_PARALLAX_PX = 26;
const PARALLAX_SEC = 0.9;

export interface FloatingPieces {
  elements: HTMLElement[];
  showFlavor: (flavor: Flavor) => void;
  setRunning: (isRunning: boolean) => void;
}

export function createFloatingPieces(container: HTMLElement): FloatingPieces {
  const elements = findAllHtml(container, '[data-piece]');
  const photos = elements.map((element) => find(element, 'img', HTMLImageElement));
  const sway = gsap.timeline({ paused: true });

  photos.forEach((photo, i) => {
    const startAngle = i * ANGLE_STEP_DEG;
    gsap.set(photo, { rotation: startAngle });
    sway.fromTo(
      photo,
      { rotation: startAngle, y: 0 },
      {
        rotation: startAngle + SWAY_DEG,
        y: i % 2 ? SWAY_PX : -SWAY_PX,
        duration: 4 + i * 0.6,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      },
      0,
    );
  });

  return {
    elements,
    showFlavor(flavor) {
      floatingPieces.forEach(({ source }, i) => {
        const photo = photos[i];
        if (photo && 'flavorPhoto' in source) {
          photo.src = getFlavorPhoto(flavor, source.flavorPhoto).src;
        }
      });
      if (!prefersReducedMotion()) sway.restart();
    },
    setRunning(isRunning) {
      sway.paused(!isRunning || prefersReducedMotion());
    },
  };
}

/** The pieces and the word shift with the mouse, each by its depth. */
export function initParallax(hero: HTMLElement, pieces: HTMLElement[], word: HTMLElement): void {
  if (!canHover()) return;
  hero.addEventListener('pointermove', ({ clientX, clientY }) => {
    if (prefersReducedMotion()) return;
    const x = clientX / window.innerWidth - 0.5;
    const y = clientY / window.innerHeight - 0.5;
    pieces.forEach((piece, i) => {
      const depth = floatingPieces[i]?.depth ?? 0;
      gsap.to(piece, {
        x: -x * PARALLAX_PX.x * depth,
        y: -y * PARALLAX_PX.y * depth,
        duration: PARALLAX_SEC,
        overwrite: 'auto',
      });
    });
    gsap.to(word, { x: x * WORD_PARALLAX_PX, duration: PARALLAX_SEC, overwrite: 'auto' });
  });
}
