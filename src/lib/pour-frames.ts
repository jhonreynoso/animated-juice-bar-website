/** Frames of the pour video in `public/images/pour`, from `000.webp` to `100.webp`. */
export const FRAME_COUNT = 101;
export const LAST_FRAME = FRAME_COUNT - 1;
export const FRAME_SIZE = { width: 720, height: 960 } as const;

const BASE_URL = import.meta.env.BASE_URL.replace(/\/$/, '');

/** They live in `public` because the script picks them by number while you scroll. */
export function frameUrl(frame: number): string {
  return `${BASE_URL}/images/pour/${String(frame).padStart(3, '0')}.webp`;
}
