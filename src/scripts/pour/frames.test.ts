import { describe, expect, it } from 'vitest';
import { latestLoadedFrame } from './frames';

const loadedFrames = new Set([0, 1, 5]);
const isLoaded = (frame: number): boolean => loadedFrames.has(frame);

describe('latestLoadedFrame', () => {
  it.each([
    { wanted: 5, shown: 5 },
    { wanted: 4, shown: 1 },
    { wanted: 100, shown: 5 },
  ])('shows frame $shown when $wanted is wanted', ({ wanted, shown }) => {
    expect(latestLoadedFrame(wanted, isLoaded)).toBe(shown);
  });

  it('shows nothing before the first frame arrives', () => {
    expect(latestLoadedFrame(3, () => false)).toBe(-1);
  });
});
