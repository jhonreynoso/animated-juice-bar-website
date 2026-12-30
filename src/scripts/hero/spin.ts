import { angleTo, shortestTurn } from '../lib/angle';
import { gsap } from '../lib/gsap';
import { prefersReducedMotion } from '../lib/media';

const IDLE_SPEED_DEG_PER_MS = 0.006;
/** Speed kept on each frame after letting go of the fruit. */
const INERTIA = 0.96;

export interface Spin {
  /** Turn added on top of the idle spin. Tweened by the intro and the flavor change. */
  boost: { angle: number };
  setRunning: (isRunning: boolean) => void;
}

/** The fruit never stops turning, and dragging it gives it a push. */
export function createSpin(fruit: HTMLElement, disc: HTMLElement, onGrab: () => void): Spin {
  const boost = { angle: 0 };
  const setRotation = gsap.quickSetter(disc, 'rotation', 'deg') as (angle: number) => void;
  let restAngle = 0;
  let velocity = 0;
  let grabAngle: number | null = null;

  const pointerAngle = ({ clientX, clientY }: PointerEvent): number => {
    const { left, top, width, height } = fruit.getBoundingClientRect();
    return angleTo({ x: left + width / 2, y: top + height / 2 }, { x: clientX, y: clientY });
  };

  const turn = (_time: number, elapsedMs: number): void => {
    if (grabAngle === null) {
      velocity *= INERTIA;
      restAngle += velocity + (prefersReducedMotion() ? 0 : elapsedMs * IDLE_SPEED_DEG_PER_MS);
    }
    setRotation(restAngle + boost.angle);
  };

  const release = (): void => {
    grabAngle = null;
  };

  fruit.addEventListener('pointerdown', (event) => {
    grabAngle = pointerAngle(event);
    fruit.setPointerCapture(event.pointerId);
    onGrab();
  });
  fruit.addEventListener('pointermove', (event) => {
    if (grabAngle === null) return;
    const angle = pointerAngle(event);
    velocity = shortestTurn(grabAngle, angle);
    restAngle += velocity;
    grabAngle = angle;
  });
  fruit.addEventListener('pointerup', release);
  fruit.addEventListener('pointercancel', release);

  return {
    boost,
    setRunning(isRunning) {
      gsap.ticker.remove(turn);
      if (isRunning) gsap.ticker.add(turn);
    },
  };
}
