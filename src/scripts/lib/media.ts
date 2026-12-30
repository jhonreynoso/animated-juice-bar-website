export const MOTION_ALLOWED = '(prefers-reduced-motion: no-preference)';
export const DESKTOP = '(width >= 900px)';

export function prefersReducedMotion(): boolean {
  return !window.matchMedia(MOTION_ALLOWED).matches;
}

export function canHover(): boolean {
  return window.matchMedia('(hover: hover)').matches;
}
