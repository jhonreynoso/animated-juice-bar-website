import { describe, expect, it } from 'vitest';
import { dropletPosition, dropletScale } from './droplet';

const launch = { center: { x: 100, y: 200 }, radius: 100, angleDeg: -90, reach: 50 };

describe('droplet', () => {
  it('leaves from just inside the rim', () => {
    const { x, y } = dropletPosition(launch, 0);
    expect(x).toBeCloseTo(100);
    expect(y).toBeCloseTo(107);
  });

  it('goes up first and ends lower than it started', () => {
    const [start, early, end] = [0, 0.2, 1].map((progress) => dropletPosition(launch, progress).y);
    expect(early).toBeLessThan(Number(start));
    expect(end).toBeGreaterThan(Number(start));
  });

  it('starts and ends invisible', () => {
    expect(dropletScale(0)).toBe(0);
    expect(dropletScale(0.5)).toBeGreaterThan(0.9);
    expect(dropletScale(1)).toBe(0);
  });
});
