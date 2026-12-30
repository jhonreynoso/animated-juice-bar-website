import { closingRing } from '../data/decoration';
import { findAllHtml } from './lib/dom';
import { gsap, REFRESH_PRIORITY } from './lib/gsap';
import { MOTION_ALLOWED } from './lib/media';

const FRUIT_TURN_DEG = 300;

/** The title rises line by line and the fruit comes in from the edges. */
export function initClosing(section: HTMLElement): void {
  gsap.matchMedia().add(MOTION_ALLOWED, () => {
    findAllHtml(section, '[data-title-line]').forEach((line, i) => {
      gsap.from(line, {
        yPercent: 110,
        duration: 0.8,
        delay: i * 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: line.parentElement,
          start: 'top 82%',
          refreshPriority: REFRESH_PRIORITY.reveal,
        },
      });
    });
    gsap.from(findAllHtml(section, '[data-ring-fruit]'), {
      x: (i: number) => closingRing[i]?.enterFrom.x ?? 0,
      y: (i: number) => closingRing[i]?.enterFrom.y ?? 0,
      rotation: (i: number) => (i % 2 ? FRUIT_TURN_DEG : -FRUIT_TURN_DEG),
      scale: 0.2,
      ease: 'power1.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        end: 'top top',
        scrub: 0.8,
        refreshPriority: REFRESH_PRIORITY.closingRing,
      },
    });
  });
}
