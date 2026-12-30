import { extras, type CupSelection, type SizeId } from '../../data/cup-options';
import { getFlavor } from '../../lib/flavor-list';
import { getFlavorPhoto } from '../../lib/images';
import { find } from '../lib/dom';
import { gsap, REFRESH_PRIORITY } from '../lib/gsap';
import { MOTION_ALLOWED, prefersReducedMotion } from '../lib/media';
import { blendedFlavor } from './order';

const CUP_SCALE: Readonly<Record<SizeId, number>> = { medium: 0.86, large: 1 };
/** Center of the base of the glass, in units of the drawing. */
const CUP_BASE = '300 826';

export interface CupDrawing {
  draw: (selection: CupSelection, options?: { isAnimated: boolean }) => void;
  wobble: () => void;
}

export function createCupDrawing(svg: SVGElement): CupDrawing {
  const findPart = (selector: string): SVGElement => find(svg, selector, SVGElement);
  const cup = findPart('[data-cup]');
  const topColor = findPart('[data-juice-top]');
  const bottomColor = findPart('[data-juice-bottom]');
  const rimSlice = findPart('[data-extra="slice"]');
  const extraParts = extras.map(({ id }) => ({ id, part: findPart(`[data-extra="${id}"]`) }));

  revealOnScroll(svg, cup);

  return {
    draw(selection, { isAnimated } = { isAnimated: true }) {
      const canMove = isAnimated && !prefersReducedMotion();
      const seconds = (duration: number): number => (canMove ? duration : 0);
      const base = getFlavor(selection.base);
      const bottom = blendedFlavor(selection) ?? base;

      rimSlice.setAttribute('href', getFlavorPhoto(base).src);
      paintStop(topColor, base.colors.juice, seconds(0.6));
      paintStop(bottomColor, bottom.colors.juice, seconds(0.6));
      extraParts.forEach(({ id, part }) => {
        const isSelected = selection.extras.includes(id);
        gsap.to(part, { autoAlpha: isSelected ? 1 : 0, duration: seconds(0.35) });
      });
      gsap.to(cup, {
        scale: CUP_SCALE[selection.size],
        transformOrigin: '50% 100%',
        duration: seconds(0.6),
        ease: 'back.out(1.7)',
      });
    },
    wobble() {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        cup,
        { rotation: -5 },
        { rotation: 0, duration: 0.9, ease: 'elastic.out(1,.35)', svgOrigin: CUP_BASE },
      );
    },
  };
}

function paintStop(stop: SVGElement, color: string, duration: number): void {
  gsap.to(stop, { attr: { 'stop-color': color }, duration });
}

function revealOnScroll(svg: SVGElement, cup: SVGElement): void {
  gsap.matchMedia().add(MOTION_ALLOWED, () => {
    gsap.from(cup, {
      y: 90,
      opacity: 0,
      duration: 0.8,
      ease: 'back.out(1.5)',
      scrollTrigger: {
        trigger: svg,
        start: 'top 70%',
        refreshPriority: REFRESH_PRIORITY.reveal,
      },
    });
  });
}
