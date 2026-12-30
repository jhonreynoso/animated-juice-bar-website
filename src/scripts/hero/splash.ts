import { angleTo } from '../lib/angle';
import { cloneTemplate } from '../lib/dom';
import { gsap } from '../lib/gsap';
import { dropletPosition, dropletScale, type Launch } from './droplet';

const DROPLET_COUNT = 22;
/** The drops leave from the top half of the fruit, the only one on screen. */
const FAN = { startDeg: -165, spreadDeg: 150, jitterDeg: 5 } as const;
/** The pointed corner of the drop aims at the top left; this turns it backwards along the flight. */
const TIP_OFFSET_DEG = 225;

function launchAngle(index: number): number {
  const { startDeg, spreadDeg, jitterDeg } = FAN;
  const step = spreadDeg / (DROPLET_COUNT - 1);
  return startDeg + index * step + gsap.utils.random(-jitterDeg, jitterDeg);
}

function throwDroplet(hero: HTMLElement, launch: Launch, color: string): void {
  const droplet = cloneTemplate(hero, '[data-droplet-template]', HTMLElement);
  const flight = { progress: 0 };
  let previous = dropletPosition(launch, 0);
  droplet.style.setProperty('--size', `${gsap.utils.random(9, 34)}px`);
  droplet.style.setProperty('--droplet-color', color);
  hero.append(droplet);

  gsap.to(flight, {
    progress: 1,
    duration: gsap.utils.random(0.8, 1.25),
    delay: gsap.utils.random(0, 0.14),
    ease: 'none',
    onUpdate() {
      const position = dropletPosition(launch, flight.progress);
      const heading = angleTo(previous, position) - TIP_OFFSET_DEG;
      const scale = dropletScale(flight.progress);
      droplet.style.transform = `translate(${position.x}px, ${position.y}px) rotate(${heading}deg) scale(${scale})`;
      previous = position;
    },
    onComplete() {
      droplet.remove();
    },
  });
}

/** Drops of juice jump from the rim of the fruit. */
export function splash(hero: HTMLElement, fruit: HTMLElement, color: string): void {
  const area = hero.getBoundingClientRect();
  const { left, top, width, height } = fruit.getBoundingClientRect();
  const center = { x: left - area.left + width / 2, y: top - area.top + height / 2 };
  const radius = width / 2;

  for (let i = 0; i < DROPLET_COUNT; i++) {
    const reach = gsap.utils.random(0.35, 1.05) * radius;
    throwDroplet(hero, { center, radius, angleDeg: launchAngle(i), reach }, color);
  }
}
