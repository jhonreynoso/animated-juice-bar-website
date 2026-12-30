export interface Point {
  x: number;
  y: number;
}

const POINT_COUNT = 320;
const FULL_TURN = Math.PI * 2;

/** Waves added to the circle. Unrelated frequencies and speeds keep the edge from looking regular. */
const RIPPLES = [
  { height: 0.075, count: 9, speed: 1 },
  { height: 0.05, count: 17, speed: -1.7 },
  { height: 0.018, count: 29, speed: 2.3 },
] as const;

/** A circle with a wavy edge. Change `phase` while it grows to make the waves move. */
export function waveOutline(center: Point, radius: number, phase: number): Point[] {
  return Array.from({ length: POINT_COUNT }, (_, i) => {
    const angle = (i / POINT_COUNT) * FULL_TURN;
    const ripple = RIPPLES.reduce(
      (sum, { height, count, speed }) => sum + height * Math.sin(angle * count + phase * speed),
      1,
    );
    return {
      x: center.x + Math.cos(angle) * radius * ripple,
      y: center.y + Math.sin(angle) * radius * ripple,
    };
  });
}

export function toClipPath(points: readonly Point[]): string {
  return `polygon(${points.map(({ x, y }) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join()})`;
}

export function toSvgPath(points: readonly Point[]): string {
  return `M${points.map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
}
