import { getFlavor } from '../../lib/flavor-list';
import { FULL_TURN_DEG } from '../lib/angle';
import { stackBackdrop } from '../lib/backdrop';
import { cloneTemplate, findHtml } from '../lib/dom';
import { gsap } from '../lib/gsap';
import { applyFlavorTheme } from '../lib/theme';
import { toClipPath, toSvgPath, waveOutline } from '../lib/wave';
import type { Spin } from './spin';
import { splash } from './splash';
import { paintFlavor, stackPhoto, type HeroView } from './view';

/** Moments of the transition, in seconds. */
const TIMING = { wave: 0.12, squeeze: 0.2, splash: 0.42, photo: 0.45, paint: 0.84 } as const;
/** The wave starts near the bottom, behind the fruit. Relative to the height of the cover. */
const WAVE_ORIGIN_Y = 0.92;
/** Extra size so that even the dips of the wave end outside the screen. */
const WAVE_OVERSHOOT = 1.32;
const WAVE_PHASE_SPEED = 5;

export function showInstantly(view: HeroView, position: number): void {
  const flavor = getFlavor(position);
  const photo = stackPhoto(view, flavor);
  photo.current.remove();
  applyFlavorTheme(findHtml(view.root, '[data-backdrop]'), flavor);
  paintFlavor(view, position);
}

/** A backdrop of the new flavor that grows as a wave of juice with a bright edge. */
function createJuiceWave(hero: HTMLElement, position: number) {
  const current = findHtml(hero, '[data-backdrop]');
  const flavor = getFlavor(position);
  const next = stackBackdrop(current, flavor);
  const edge = cloneTemplate(hero, '[data-wave-edge-template]', SVGSVGElement);
  const strokes = edge.querySelectorAll('path');
  edge.style.setProperty('--wave-color', flavor.colors.juice);
  next.after(edge);

  const { offsetWidth, offsetHeight } = hero;
  const center = { x: offsetWidth / 2, y: offsetHeight * WAVE_ORIGIN_Y };
  const finalRadius = Math.hypot(center.x, center.y) * WAVE_OVERSHOOT;

  return {
    grow(progress: number): void {
      const phase = progress * WAVE_PHASE_SPEED + position;
      const outline = waveOutline(center, progress * finalRadius, phase);
      const path = toSvgPath(outline);
      next.style.clipPath = toClipPath(outline);
      strokes.forEach((stroke) => {
        stroke.setAttribute('d', path);
      });
    },
    finish(): void {
      current.remove();
      edge.remove();
      next.style.clipPath = '';
    },
  };
}

function enterFlavor(view: HeroView, position: number): void {
  const letters = paintFlavor(view, position);
  gsap.from(letters, { yPercent: 115, duration: 0.75, stagger: 0.05, ease: 'power4.out' });
  gsap.fromTo(
    view.pieces.elements,
    { scale: 0 },
    { scale: 1, duration: 0.8, stagger: 0.05, ease: 'back.out(1.8)' },
  );
  gsap.to(view.infoLines, { opacity: 1, x: 0, duration: 0.5, stagger: 0.08 });
}

/** Everything changes at once: letters, wave of juice, drops and a full turn of the fruit. */
export function playTransition(
  view: HeroView,
  spin: Spin,
  position: number,
  onComplete: () => void,
): void {
  const { root, fruit, infoLines, pieces } = view;
  const flavor = getFlavor(position);
  const photo = stackPhoto(view, flavor);
  const wave = createJuiceWave(root, position);
  const growth = { progress: 0 };

  const finish = (): void => {
    wave.finish();
    photo.current.remove();
    photo.next.style.clipPath = '';
    onComplete();
  };

  gsap
    .timeline({ onComplete: finish })
    .to(
      root.querySelectorAll('[data-letter]'),
      { yPercent: -115, duration: 0.4, stagger: 0.035, ease: 'power3.in' },
      0,
    )
    .to(infoLines, { opacity: 0, x: -24, duration: 0.3 }, 0)
    .to(
      pieces.elements,
      { scale: 0, duration: 0.4, stagger: 0.02, ease: 'back.in(1.6)', overwrite: 'auto' },
      0,
    )
    .to(spin.boost, { angle: `+=${FULL_TURN_DEG}`, duration: 1.5, ease: 'power3.inOut' }, 0)
    .to(
      growth,
      {
        progress: 1,
        duration: 0.95,
        ease: 'power1.in',
        onUpdate() {
          wave.grow(growth.progress);
        },
      },
      TIMING.wave,
    )
    .add(() => {
      splash(root, fruit, flavor.colors.juice);
    }, TIMING.splash)
    .fromTo(
      photo.next,
      { clipPath: 'circle(0% at 50% 50%)' },
      { clipPath: 'circle(72% at 50% 50%)', duration: 0.6, ease: 'power2.inOut' },
      TIMING.photo,
    )
    .fromTo(
      fruit,
      { scale: 1 },
      { scale: 0.9, duration: 0.4, yoyo: true, repeat: 1, ease: 'sine.inOut' },
      TIMING.squeeze,
    )
    .add(() => {
      enterFlavor(view, position);
    }, TIMING.paint);
}
