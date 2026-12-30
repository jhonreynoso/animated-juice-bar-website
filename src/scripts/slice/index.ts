import { getFlavor } from '../../lib/flavor-list';
import { getFlavorPhoto } from '../../lib/images';
import { find, findHtml } from '../lib/dom';
import { gsap, REFRESH_PRIORITY } from '../lib/gsap';
import { MOTION_ALLOWED, prefersReducedMotion } from '../lib/media';
import { listen } from '../lib/page-events';
import { strands } from './geometry';
import { createStrandView, wedgePosition } from './strand-view';

const SCROLL_PX = 1500;
/** The wedge stops here, and the last drops keep falling until the end of the scroll. */
const FULLY_OUT_AT = 0.86;
/** Still picture for people who prefer no motion: strands stretched, none broken. */
const STILL_PROGRESS = 0.4;

/** The scroll pulls a wedge out of the fruit and the juice stretches until it breaks. */
export function initSlice(section: HTMLElement): void {
  const fruit = findHtml(section, '[data-sliced-fruit]');
  const wedge = find(fruit, '[data-wedge]', HTMLImageElement);
  const remainder = find(fruit, '[data-remainder]', HTMLImageElement);
  const strandViews = strands.map((strand, i) =>
    createStrandView(find(fruit, `[data-strand="${i}"]`, SVGElement), strand),
  );

  const pullWedge = (progress: number): void => {
    const pull = Math.min(1, progress / FULLY_OUT_AT);
    gsap.set(wedge, wedgePosition(pull));
    strandViews.forEach((draw) => {
      draw(pull);
    });
  };

  listen('flavor:changed', (position) => {
    const { src } = getFlavorPhoto(getFlavor(position));
    wedge.src = src;
    remainder.src = src;
  });

  if (prefersReducedMotion()) pullWedge(STILL_PROGRESS);
  gsap.matchMedia().add(MOTION_ALLOWED, () => {
    const scene = { progress: 0 };
    pullWedge(0);
    gsap
      .timeline({
        scrollTrigger: {
          trigger: section,
          pin: findHtml(section, '[data-slice-stage]'),
          scrub: 0.5,
          end: `+=${SCROLL_PX}`,
          refreshPriority: REFRESH_PRIORITY.slice,
        },
      })
      .to(scene, {
        progress: 1,
        duration: 1,
        ease: 'none',
        onUpdate() {
          pullWedge(scene.progress);
        },
      })
      .fromTo(fruit, { rotation: -14 }, { rotation: 10, duration: 1, ease: 'none' }, 0);
  });
}
