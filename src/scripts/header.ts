import { prefersReducedMotion } from './lib/media';

/** With motion, the pill appears halfway through the zoom into the fruit. */
const PILL_SCROLL_PX = 950;
/** Without motion there is no zoom: it appears when the cover is almost gone. */
const PILL_SCROLL_SCREENS = 0.8;

/** The header shrinks into a pill after the cover. */
export function initHeader(header: HTMLElement): void {
  const update = (): void => {
    const limit = prefersReducedMotion()
      ? window.innerHeight * PILL_SCROLL_SCREENS
      : PILL_SCROLL_PX;
    header.classList.toggle('is-pill', window.scrollY > limit);
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}
