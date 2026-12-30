import { pourSteps } from '../../data/sections';
import { FRAME_COUNT, FRAME_SIZE, frameUrl, LAST_FRAME } from '../../lib/pour-frames';
import { find, findAllHtml, findHtml } from '../lib/dom';
import { gsap, REFRESH_PRIORITY } from '../lib/gsap';
import { MOTION_ALLOWED, prefersReducedMotion } from '../lib/media';
import { latestLoadedFrame } from './frames';

const SCROLL_PX = 2600;
/** Pause on the full glass before the section leaves, relative to the length of the video. */
const FINAL_HOLD = 0.12;

/** The scroll works as the progress bar of a video that fills the glass. */
export function initPour(section: HTMLElement): void {
  const steps = findAllHtml(section, '[data-pour-step]');
  const video = { frame: 0 };
  const player = createFramePlayer(find(section, 'canvas', HTMLCanvasElement));

  const render = (): void => {
    const frame = Math.round(video.frame);
    markReachedSteps(steps, frame);
    player.draw(frame);
  };

  if (prefersReducedMotion()) markReachedSteps(steps, LAST_FRAME);
  gsap.matchMedia().add(MOTION_ALLOWED, () => {
    render();
    afterPageLoad(() => {
      player.load(render);
    });
    gsap
      .timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          pin: findHtml(section, '[data-pour-stage]'),
          scrub: 0.6,
          end: `+=${SCROLL_PX}`,
          refreshPriority: REFRESH_PRIORITY.pour,
        },
      })
      .to(video, { frame: LAST_FRAME, duration: 1, onUpdate: render })
      .to({}, { duration: FINAL_HOLD });
  });
}

function markReachedSteps(steps: HTMLElement[], frame: number): void {
  steps.forEach((step, i) => {
    step.classList.toggle('is-reached', frame >= (pourSteps[i]?.startFrame ?? 0));
  });
}

/** The frames weigh a few megabytes: the cover goes first. */
function afterPageLoad(action: () => void): void {
  if (document.readyState === 'complete') action();
  else window.addEventListener('load', action, { once: true });
}

function createFramePlayer(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  let frames: HTMLImageElement[] = [];
  let drawnFrame = -1;

  return {
    load(onFrameLoaded: () => void): void {
      if (frames.length > 0) return;
      frames = Array.from({ length: FRAME_COUNT }, (_, i) => {
        const image = new Image();
        image.addEventListener('load', onFrameLoaded);
        image.src = frameUrl(i);
        return image;
      });
    },
    draw(frame: number): void {
      const available = latestLoadedFrame(frame, (i) => Boolean(frames[i]?.naturalWidth));
      const image = frames[available];
      if (!image || available === drawnFrame) return;
      drawnFrame = available;
      context?.drawImage(image, 0, 0, FRAME_SIZE.width, FRAME_SIZE.height);
    },
  };
}
