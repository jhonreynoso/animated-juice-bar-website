import { toRadians } from '../lib/angle';
import type { Point } from '../lib/wave';

/** Everything is measured on the 1000 × 1000 drawing that covers the fruit. */
export const VIEW_SIZE = 1000;
const CENTER = VIEW_SIZE / 2;

/** Directions of both cuts. -90° points up. */
const CUT_DEG = { left: -112, right: -70 } as const;
const AXIS_DEG = (CUT_DEG.left + CUT_DEG.right) / 2;
/** Any distance beyond the rim works: the photo ends before. */
const OUTSIDE = 760;
const WEDGE_TIP = 820;
/** How far the wedge comes out. */
const WEDGE_TRAVEL = 330;

export function pointAt(angleDeg: number, distance: number): Point {
  const angle = toRadians(angleDeg);
  return { x: CENTER + Math.cos(angle) * distance, y: CENTER + Math.sin(angle) * distance };
}

function toPercentClipPath(points: readonly Point[]): string {
  const percent = (value: number): string => `${(value / VIEW_SIZE) * 100}%`;
  return `polygon(${points.map(({ x, y }) => `${percent(x)} ${percent(y)}`).join()})`;
}

/** The same photo is used twice: one copy shows only the wedge... */
export const WEDGE_CLIP_PATH = toPercentClipPath([
  pointAt(AXIS_DEG, 0),
  pointAt(CUT_DEG.left, OUTSIDE),
  pointAt(AXIS_DEG, WEDGE_TIP),
  pointAt(CUT_DEG.right, OUTSIDE),
]);

/** ...and the other one, everything else. */
export const REMAINDER_CLIP_PATH = toPercentClipPath([
  pointAt(AXIS_DEG, 0),
  pointAt(CUT_DEG.right, OUTSIDE),
  { x: 1300, y: 1300 },
  { x: -300, y: 1300 },
  pointAt(CUT_DEG.left, OUTSIDE),
]);

/** Displacement of the wedge when it is `pull` (0 to 1) of the way out. */
export function wedgeOffset(pull: number): Point {
  const { x, y } = pointAt(AXIS_DEG, WEDGE_TRAVEL * pull);
  return { x: x - CENTER, y: y - CENTER };
}

/** A string of juice stretched between the fruit and the wedge. */
export interface Strand {
  cut: keyof typeof CUT_DEG;
  /** Distance from the center of the fruit. */
  distance: number;
  thickness: number;
  /** Pull at which it breaks. */
  breaksAt: number;
}

export const strands: readonly Strand[] = [
  { cut: 'left', distance: 150, thickness: 17, breaksAt: 0.5 },
  { cut: 'right', distance: 190, thickness: 13, breaksAt: 0.62 },
  { cut: 'left', distance: 250, thickness: 22, breaksAt: 0.76 },
  { cut: 'right', distance: 300, thickness: 18, breaksAt: 0.56 },
  { cut: 'left', distance: 345, thickness: 12, breaksAt: 0.66 },
  { cut: 'right', distance: 395, thickness: 22, breaksAt: 0.84 },
  { cut: 'left', distance: 430, thickness: 14, breaksAt: 0.45 },
  { cut: 'right', distance: 440, thickness: 11, breaksAt: 0.5 },
];

export interface Drop extends Point {
  radius: number;
}

export type StrandShape =
  | { state: 'closed' }
  | {
      state: 'stretched';
      body: string;
      shine: { path: string; width: number };
      /** Small puddles where the strand touches each side of the cut. */
      puddles: { fruit: Point; wedge: Point };
      puddleAngle: number;
      drop: Drop;
    }
  | { state: 'broken'; fallingDrop: Drop | null; hangingDrop: Drop };

/** Below this pull the cut still looks closed. */
const VISIBLE_PULL = 0.02;
const MIN_NECK = 1.4;
/** Pull it takes a loose drop to fall out of sight. */
const FALL_PULL = 0.24;
const FALL_DISTANCE = 700;

/** Shape of a strand when the wedge is `pull` (0 to 1) of the way out. */
export function strandShape(strand: Strand, pull: number): StrandShape {
  if (pull < VISIBLE_PULL) return { state: 'closed' };

  const { thickness } = strand;
  const inward = strand.cut === 'right' ? 1 : -1;
  const edge = pointAt(CUT_DEG[strand.cut], strand.distance);
  const offset = wedgeOffset(pull);
  const start = { x: edge.x + inward * thickness * 0.5, y: edge.y };
  const end = { x: start.x + offset.x - inward * thickness, y: start.y + offset.y };

  const ends = { strand, inward, start, end };
  return pull < strand.breaksAt ? stretchedShape(ends, pull) : brokenShape(ends, pull);
}

interface StrandEnds {
  strand: Strand;
  /** Horizontal direction from the cut towards the wedge: 1 or -1. */
  inward: number;
  start: Point;
  end: Point;
}

/** A thin neck that sags and gets thinner, wide at both ends, with a drop in the middle. */
function stretchedShape({ strand, inward, start, end }: StrandEnds, pull: number): StrandShape {
  const { thickness, breaksAt, cut } = strand;
  const length = WEDGE_TRAVEL * pull;
  const neck = Math.max(MIN_NECK, thickness * (1 - pull / breaksAt) ** 0.75 * 0.8);
  const base = neck + 4;
  const middle = {
    x: (start.x + end.x) / 2 - inward * (6 + thickness * 0.5),
    y: (start.y + end.y) / 2 + length * 0.1,
  };
  const body = [
    `M${start.x - base} ${start.y + 4}`,
    `C${start.x - neck} ${start.y - length * 0.12}`,
    `${middle.x - neck} ${middle.y + length * 0.2} ${middle.x - neck} ${middle.y}`,
    `S${end.x - neck} ${end.y + length * 0.14} ${end.x - base} ${end.y - 4}`,
    `L${end.x + base} ${end.y - 4}`,
    `C${end.x + neck} ${end.y + length * 0.14}`,
    `${middle.x + neck} ${middle.y - length * 0.2} ${middle.x + neck} ${middle.y}`,
    `S${start.x + neck} ${start.y - length * 0.12} ${start.x + base} ${start.y + 4}Z`,
  ].join(' ');

  return {
    state: 'stretched',
    body,
    shine: {
      path: `M${middle.x - neck * 0.3} ${middle.y - length * 0.22}V${middle.y + length * 0.2}`,
      width: neck * 0.35,
    },
    puddles: {
      fruit: { x: start.x - inward * thickness * 0.3, y: start.y },
      wedge: { x: end.x + inward * thickness * 0.6, y: end.y },
    },
    puddleAngle: CUT_DEG[cut],
    drop: {
      x: middle.x,
      y: middle.y + length * 0.06,
      radius: Math.min(thickness * 0.55, neck + 3),
    },
  };
}

/** One drop falls and another one stays hanging from the wedge. */
function brokenShape({ strand, inward, start, end }: StrandEnds, pull: number): StrandShape {
  const { thickness, breaksAt } = strand;
  const fall = Math.min(1, (pull - breaksAt) / FALL_PULL);
  const fallingDrop = {
    x: start.x - inward * thickness,
    y: start.y - 90 + fall ** 2 * FALL_DISTANCE,
    radius: thickness * 0.62,
  };
  return {
    state: 'broken',
    fallingDrop: fall < 1 ? fallingDrop : null,
    hangingDrop: {
      x: end.x,
      y: end.y + thickness * (0.6 + fall * 0.5),
      radius: thickness * 0.55 * (1 - fall * 0.35),
    },
  };
}
