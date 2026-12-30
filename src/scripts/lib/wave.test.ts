import { describe, expect, it } from 'vitest';
import { toClipPath, toSvgPath, waveOutline } from './wave';

const CENTER = { x: 50, y: 80 };

describe('waveOutline', () => {
  it('stays close to the circle it decorates', () => {
    const distances = waveOutline(CENTER, 100, 2).map(({ x, y }) =>
      Math.hypot(x - CENTER.x, y - CENTER.y),
    );
    expect(Math.min(...distances)).toBeGreaterThan(85);
    expect(Math.max(...distances)).toBeLessThan(115);
  });

  it('collapses into its center with no radius', () => {
    expect(waveOutline(CENTER, 0, 2).every(({ x, y }) => x === 50 && y === 80)).toBe(true);
  });

  it('moves the waves with the phase', () => {
    expect(waveOutline(CENTER, 100, 0)).not.toEqual(waveOutline(CENTER, 100, 1));
  });
});

describe('outline formats', () => {
  const triangle = [
    { x: 0, y: 0 },
    { x: 10.04, y: 0 },
    { x: 5, y: 8.66 },
  ];

  it('writes a CSS clip path in px', () => {
    expect(toClipPath(triangle)).toBe('polygon(0.0px 0.0px,10.0px 0.0px,5.0px 8.7px)');
  });

  it('writes a closed SVG path', () => {
    expect(toSvgPath(triangle)).toBe('M0.0 0.0L10.0 0.0L5.0 8.7Z');
  });
});
