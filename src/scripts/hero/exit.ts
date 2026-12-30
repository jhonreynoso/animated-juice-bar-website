import { findAllHtml, findHtml } from '../lib/dom';
import { gsap, REFRESH_PRIORITY } from '../lib/gsap';
import { MOTION_ALLOWED } from '../lib/media';
import { toClipPath, waveOutline } from '../lib/wave';

const SCROLL_PX = 1500;
/** The fruit ends a bit larger than the diagonal of the screen, so it covers the corners. */
const ZOOM_MARGIN = 1.12;
/** The wave of paper grows from the bottom left corner. Relative to the size of the screen. */
const PAPER_ORIGIN = { x: 0.12, y: 1.02 } as const;
const PAPER_OVERSHOOT = 1.25;
const PAPER_PHASE_SPEED = 4;

/** Leaving the cover: the camera goes into the fruit and a wave of paper opens the menu. */
export function initHeroExit(hero: HTMLElement): void {
  const fruit = findHtml(hero, '[data-fruit]');
  const camera = findHtml(hero, '[data-camera]');
  const paper = findHtml(hero, '[data-paper]');
  const fading = [...findAllHtml(hero, '[data-fades-on-exit]'), hero.querySelector('[data-orbit]')];
  const paperWave = { progress: 0 };

  const fruitCenterY = (): number => fruit.offsetTop + fruit.offsetHeight / 2;
  const zoom = (): number =>
    (ZOOM_MARGIN * Math.hypot(window.innerWidth, window.innerHeight)) / fruit.offsetWidth;

  const growPaper = (): void => {
    const { progress } = paperWave;
    const width = window.innerWidth;
    const height = hero.offsetHeight;
    const center = { x: width * PAPER_ORIGIN.x, y: height * PAPER_ORIGIN.y };
    const radius = progress * Math.hypot(width, height) * PAPER_OVERSHOOT;
    paper.style.clipPath = progress
      ? toClipPath(waveOutline(center, radius, progress * PAPER_PHASE_SPEED))
      : 'circle(0)';
  };

  gsap.matchMedia().add(MOTION_ALLOWED, () => {
    gsap
      .timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hero,
          pin: true,
          scrub: 0.5,
          end: `+=${SCROLL_PX}`,
          invalidateOnRefresh: true,
          refreshPriority: REFRESH_PRIORITY.hero,
        },
      })
      .to(fading, { opacity: 0, duration: 0.22 }, 0.03)
      .to(
        camera,
        {
          y: () => hero.offsetHeight / 2 - fruitCenterY(),
          scale: zoom,
          transformOrigin: () => `50% ${fruitCenterY()}px`,
          duration: 0.66,
          ease: 'power1.in',
        },
        0,
      )
      .to(paperWave, { progress: 1, duration: 0.34, ease: 'power1.in', onUpdate: growPaper }, 0.64);
  });
}
