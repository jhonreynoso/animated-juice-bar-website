import { findAllHtml, findHtml, onButtonClick } from './lib/dom';
import { gsap, REFRESH_PRIORITY } from './lib/gsap';
import { DESKTOP, MOTION_ALLOWED } from './lib/media';
import { emit } from './lib/page-events';

const FRUIT_TURN_DEG = 160;

/** On desktop the page stays still and the scroll moves the menu sideways. */
export function initMenu(section: HTMLElement): void {
  onButtonClick(section, '[data-show-flavor]', (button) => {
    emit('flavor:requested', Number(button.dataset.showFlavor));
  });
  gsap.matchMedia().add(`${MOTION_ALLOWED} and ${DESKTOP}`, () => {
    const track = findHtml(section, '[data-track]');
    const overflow = (): number => track.scrollWidth - window.innerWidth;
    const slide = gsap.to(track, {
      x: () => -overflow(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 0.6,
        end: () => `+=${overflow()}`,
        invalidateOnRefresh: true,
        refreshPriority: REFRESH_PRIORITY.menu,
      },
    });
    findAllHtml(track, '[data-menu-item]').forEach((item) => {
      animateItem(item, slide);
    });
  });
}

function animateItem(item: HTMLElement, slide: gsap.core.Tween): void {
  const trigger = { trigger: item, containerAnimation: slide, scrub: true };
  gsap.fromTo(
    findHtml(item, '[data-halo]'),
    { scale: 0.15 },
    {
      scale: 1,
      ease: 'power1.out',
      scrollTrigger: { ...trigger, start: 'left 92%', end: 'left 25%' },
    },
  );
  gsap.fromTo(
    findHtml(item, '[data-menu-fruit]'),
    { rotation: -FRUIT_TURN_DEG },
    {
      rotation: FRUIT_TURN_DEG,
      ease: 'none',
      scrollTrigger: { ...trigger, start: 'left right', end: 'right left' },
    },
  );
}
