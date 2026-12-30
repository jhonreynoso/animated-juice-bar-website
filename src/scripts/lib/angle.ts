import type { Point } from './wave';

export const FULL_TURN_DEG = 360;
const HALF_TURN_DEG = 180;

export function toRadians(degrees: number): number {
  return (degrees * Math.PI) / HALF_TURN_DEG;
}

/** Direction from `center` to `point`, in degrees. */
export function angleTo(center: Point, point: Point): number {
  return (Math.atan2(point.y - center.y, point.x - center.x) * HALF_TURN_DEG) / Math.PI;
}

/** Shortest way from one angle to another, so crossing ±180° does not cause a full spin. */
export function shortestTurn(from: number, to: number): number {
  const turn = (to - from + HALF_TURN_DEG + FULL_TURN_DEG) % FULL_TURN_DEG;
  return turn - HALF_TURN_DEG;
}
