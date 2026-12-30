import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Phones resize the viewport when the address bar hides; recalculating then makes pins jump.
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Pinned scenes push down everything below them, so they must be measured from top to bottom.
 * Higher values are measured first.
 */
export const REFRESH_PRIORITY = {
  hero: 4,
  menu: 2,
  slice: 1.5,
  pour: 1,
  closingRing: 0,
  reveal: -5,
} as const;

export { gsap, ScrollTrigger };
