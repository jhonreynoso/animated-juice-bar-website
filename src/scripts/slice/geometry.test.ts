import { describe, expect, it } from 'vitest';
import { pointAt, strandShape, wedgeOffset, type Strand } from './geometry';

const strand: Strand = { cut: 'left', distance: 250, thickness: 20, breaksAt: 0.6 };

describe('wedgeOffset', () => {
  it('starts in place and comes out upwards', () => {
    expect(wedgeOffset(0)).toEqual({ x: 0, y: 0 });
    expect(wedgeOffset(1).y).toBeCloseTo(-330, 0);
  });
});

describe('pointAt', () => {
  it('measures from the center of the drawing', () => {
    const { x, y } = pointAt(-90, 100);
    expect(x).toBeCloseTo(500);
    expect(y).toBeCloseTo(400);
  });
});

describe('strandShape', () => {
  it('is hidden while the cut is closed', () => {
    expect(strandShape(strand, 0).state).toBe('closed');
  });

  it('gets thinner as it stretches', () => {
    const early = strandShape(strand, 0.1);
    const late = strandShape(strand, 0.5);
    if (early.state !== 'stretched' || late.state !== 'stretched') {
      throw new Error('Both should be stretched');
    }
    expect(late.shine.width).toBeLessThan(early.shine.width);
  });

  it('breaks at its own moment and lets a drop fall', () => {
    expect(strandShape(strand, 0.59).state).toBe('stretched');
    expect(strandShape(strand, 0.6)).toMatchObject({
      state: 'broken',
      fallingDrop: { radius: 12.4 },
    });
  });

  it('keeps only the hanging drop once the other one is gone', () => {
    const shape = strandShape(strand, 1);
    expect(shape).toMatchObject({ state: 'broken', fallingDrop: null });
    expect(shape).toHaveProperty('hangingDrop.radius');
  });
});
