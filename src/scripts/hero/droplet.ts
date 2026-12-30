import { toRadians } from '../lib/angle';
import type { Point } from '../lib/wave';

export interface Launch {
  center: Point;
  /** Radius of the fruit the drops jump from. */
  radius: number;
  angleDeg: number;
  /** Distance it flies outwards, in px. */
  reach: number;
}

/** Drops start slightly inside the rim, so they seem to come out of the pulp. */
const RIM = 0.93;
/** Fall by the end of the flight, relative to the radius. */
const GRAVITY = 0.75;

/** Position of a drop along its flight, from 0 to 1. */
export function dropletPosition(launch: Launch, progress: number): Point {
  const { center, radius, reach } = launch;
  const angle = toRadians(launch.angleDeg);
  const distance = radius * RIM + reach * progress;
  return {
    x: center.x + Math.cos(angle) * distance,
    y: center.y + Math.sin(angle) * distance + radius * GRAVITY * progress ** 2,
  };
}

/** Pops up at once and shrinks at the end of the flight. */
export function dropletScale(progress: number): number {
  return Math.min(1, progress * 5) * (1 - progress ** 4);
}
