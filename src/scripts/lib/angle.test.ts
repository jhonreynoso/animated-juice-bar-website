import { describe, expect, it } from 'vitest';
import { angleTo, shortestTurn } from './angle';

describe('angleTo', () => {
  it('measures clockwise from the right, as the screen does', () => {
    expect(angleTo({ x: 10, y: 10 }, { x: 20, y: 10 })).toBe(0);
    expect(angleTo({ x: 10, y: 10 }, { x: 10, y: 20 })).toBe(90);
  });
});

describe('shortestTurn', () => {
  it.each([
    { from: 10, to: 30, turn: 20 },
    { from: 30, to: 10, turn: -20 },
    { from: 175, to: -175, turn: 10 },
    { from: -175, to: 175, turn: -10 },
  ])('goes from $from° to $to° turning $turn°', ({ from, to, turn }) => {
    expect(shortestTurn(from, to)).toBe(turn);
  });
});
