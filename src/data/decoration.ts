/** Placement of the loose fruit and leaves. Percentages are relative to their section. */

export interface FloatingPiece {
  /** A fixed photo, or a photo of the current flavor. */
  source: { image: string } | { flavorPhoto: 'mini' | 'blurred' };
  left: number;
  top: number;
  /** `top` on phones, where the leaves sit lower so they do not cover the text. */
  topOnMobile?: number;
  /** Width in vw. */
  size: number;
  /** How much it follows the mouse. Closer pieces move more. */
  depth: number;
}

export const floatingPieces: readonly FloatingPiece[] = [
  { source: { image: 'mint-1' }, left: 18, top: 34, topOnMobile: 47, size: 8, depth: 0.9 },
  { source: { flavorPhoto: 'mini' }, left: 79, top: 20, size: 7, depth: 0.7 },
  { source: { image: 'mint-blurred' }, left: -9, top: 22, topOnMobile: 50, size: 19, depth: 2 },
  { source: { flavorPhoto: 'blurred' }, left: 91, top: 84, size: 17, depth: 2.2 },
  { source: { image: 'mint-2' }, left: 69, top: 34, topOnMobile: 46, size: 5, depth: 0.5 },
  { source: { flavorPhoto: 'mini' }, left: 24, top: 17, size: 4.5, depth: 0.45 },
  { source: { image: 'mint-3' }, left: 90, top: 36, topOnMobile: 53, size: 6, depth: 1 },
  { source: { flavorPhoto: 'mini' }, left: 14, top: 15, size: 3.4, depth: 0.4 },
];

export interface RingFruit {
  left: number;
  top: number;
  /** Where it flies in from, in px from its final place. */
  enterFrom: { x: number; y: number };
}

/** Fruit around the closing message. Fruit `n` shows flavor `n`. */
export const closingRing: readonly RingFruit[] = [
  { left: -5, top: -8, enterFrom: { x: 300, y: 260 } },
  { left: 72, top: -12, enterFrom: { x: -300, y: 260 } },
  { left: 84, top: 46, enterFrom: { x: -380, y: -60 } },
  { left: 67, top: 78, enterFrom: { x: 0, y: -320 } },
  { left: -7, top: 70, enterFrom: { x: 320, y: -220 } },
];
