const INTERVAL_MS = 4200;
const LABELS = { pause: 'Pausar', play: 'Reproducir' } as const;

interface AutoplayOptions {
  button: HTMLElement;
  /** Region that names the current flavor. */
  liveRegion: HTMLElement;
  startsPlaying: boolean;
  canAdvance: () => boolean;
  advance: () => void;
}

export interface Autoplay {
  stop: () => void;
}

export function createAutoplay(options: AutoplayOptions): Autoplay {
  const { button, liveRegion, canAdvance, advance } = options;
  let isPlaying = options.startsPlaying;

  const setPlaying = (value: boolean): void => {
    isPlaying = value;
    button.textContent = value ? LABELS.pause : LABELS.play;
    // Announce the changes people ask for, not the ones that happen on their own.
    liveRegion.setAttribute('aria-live', value ? 'off' : 'polite');
  };

  button.addEventListener('click', () => {
    setPlaying(!isPlaying);
  });
  window.setInterval(() => {
    if (isPlaying && !document.hidden && canAdvance()) advance();
  }, INTERVAL_MS);
  setPlaying(isPlaying);

  return {
    stop() {
      setPlaying(false);
    },
  };
}
