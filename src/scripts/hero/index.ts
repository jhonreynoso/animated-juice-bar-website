import { flavors } from '../../data/flavors';
import { wrapFlavor } from '../../lib/flavor-list';
import { getFlavorPhoto } from '../../lib/images';
import { findHtml, onButtonClick } from '../lib/dom';
import { gsap } from '../lib/gsap';
import { MOTION_ALLOWED, prefersReducedMotion } from '../lib/media';
import { listen } from '../lib/page-events';
import { createAutoplay } from './autoplay';
import { initHeroExit } from './exit';
import { initParallax } from './floating-pieces';
import { createSpin, type Spin } from './spin';
import { playTransition, showInstantly } from './transition';
import { createHeroView, markSelected, type HeroView } from './view';

/** Time for the smooth scroll to reach the cover before the flavor changes. */
const SCROLL_TO_TOP_MS = 900;
/** Autoplay only runs near the top. Relative to the height of the screen. */
const AUTOPLAY_SCROLL_LIMIT = 0.15;
const KEYBOARD_SCROLL_LIMIT = 0.5;

const KEY_STEPS: Readonly<Record<string, number>> = { ArrowLeft: -1, ArrowRight: 1 };

export function initHero(root: HTMLElement): void {
  const view = createHeroView(root);
  let position = 0;
  let isChanging = false;

  const changeFlavor = (requested: number): void => {
    const next = wrapFlavor(requested);
    // A click during a transition is ignored, so rapid clicks never leave it half done.
    if (isChanging || next === position) return;
    position = next;
    markSelected(view, position);
    if (prefersReducedMotion()) {
      showInstantly(view, position);
      return;
    }
    isChanging = true;
    playTransition(view, spin, position, () => {
      isChanging = false;
    });
  };

  const autoplay = createAutoplay({
    button: findHtml(root, '[data-autoplay-toggle]'),
    liveRegion: findHtml(root, '[data-flavor-info]'),
    startsPlaying: !prefersReducedMotion(),
    canAdvance: () => isScrolledLessThan(AUTOPLAY_SCROLL_LIMIT),
    advance: () => {
      changeFlavor(position + 1);
    },
  });

  const choose = (next: number): void => {
    autoplay.stop();
    changeFlavor(next);
  };

  const spin = createSpin(view.fruit, view.disc, autoplay.stop);

  onButtonClick(root, '[data-flavor-option]', (button) => {
    choose(Number(button.dataset.flavorOption));
  });
  onButtonClick(root, '[data-flavor-step]', (button) => {
    choose(position + Number(button.dataset.flavorStep));
  });
  window.addEventListener('keydown', (event) => {
    const step = KEY_STEPS[event.key];
    // With a modifier the arrows belong to the browser: Alt + Left goes back.
    const hasModifier = event.altKey || event.ctrlKey || event.metaKey;
    if (!step || hasModifier || !isScrolledLessThan(KEYBOARD_SCROLL_LIMIT)) return;
    choose(position + step);
  });
  listen('flavor:requested', (requested) => {
    autoplay.stop();
    const isInstant = prefersReducedMotion();
    window.scrollTo({ top: 0, behavior: isInstant ? 'auto' : 'smooth' });
    window.setTimeout(changeFlavor, isInstant ? 0 : SCROLL_TO_TOP_MS, requested);
  });

  preloadFlavors();
  initParallax(root, view.pieces.elements, view.word);
  runWhileVisible(view, spin);
  playIntro(view, spin);
  initHeroExit(root);
}

function isScrolledLessThan(screens: number): boolean {
  return window.scrollY < window.innerHeight * screens;
}

/** Loads the photos in advance, so a change of flavor never shows a half-loaded one. */
function preloadFlavors(): void {
  for (const flavor of flavors) {
    new Image().src = getFlavorPhoto(flavor).src;
    new Image().src = getFlavorPhoto(flavor, 'backdrop').src;
  }
}

/** The endless animations rest while the cover is off screen. */
function runWhileVisible(view: HeroView, spin: Spin): void {
  new IntersectionObserver((entries) => {
    const isVisible = entries.at(-1)?.isIntersecting ?? false;
    spin.setRunning(isVisible);
    view.pieces.setRunning(isVisible);
  }).observe(view.root);
}

function playIntro({ word, fruit }: HeroView, spin: Spin): void {
  gsap.matchMedia().add(MOTION_ALLOWED, () => {
    gsap.from(word.querySelectorAll('[data-letter]'), {
      yPercent: 115,
      duration: 0.9,
      stagger: 0.07,
      ease: 'power4.out',
    });
    gsap.from(spin.boost, { angle: -220, duration: 1.8, ease: 'power3.out' });
    gsap.from(fruit, { yPercent: 35, duration: 1.3, ease: 'power3.out' });
  });
}
