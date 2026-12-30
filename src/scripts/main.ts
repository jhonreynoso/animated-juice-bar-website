import { initBuilder } from './builder';
import { initClosing } from './closing';
import { initCravings } from './cravings';
import { initHeader } from './header';
import { initHero } from './hero';
import { findHtml } from './lib/dom';
import { ScrollTrigger } from './lib/gsap';
import { initMenu } from './menu';
import { initPour } from './pour';
import { initSlice } from './slice';

/** One entry point, because every scene must exist before measuring the page. */
const SECTIONS = {
  header: initHeader,
  hero: initHero,
  menu: initMenu,
  slice: initSlice,
  pour: initPour,
  builder: initBuilder,
  cravings: initCravings,
  closing: initClosing,
};

for (const [name, init] of Object.entries(SECTIONS)) {
  init(findHtml(document, `[data-section="${name}"]`));
}

const measure = (): void => {
  ScrollTrigger.refresh();
};

ScrollTrigger.sort();
window.addEventListener('load', measure);
void document.fonts.ready.then(measure);
