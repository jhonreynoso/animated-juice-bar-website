/**
 * Closest frame, at or before `frame`, that has already loaded.
 * Returns -1 when there is none.
 */
export function latestLoadedFrame(frame: number, isLoaded: (frame: number) => boolean): number {
  let candidate = frame;
  while (candidate >= 0 && !isLoaded(candidate)) candidate--;
  return candidate;
}
