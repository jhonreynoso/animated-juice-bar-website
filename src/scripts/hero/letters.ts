import { splitLetters, wordFitLetters } from '../../lib/letters';
import { cloneTemplate, findHtml } from '../lib/dom';

/** Replaces the giant word. Returns its letters, so they can be animated one by one. */
export function renderWord(word: HTMLElement, text: string): HTMLElement[] {
  const letters = splitLetters(text).map((character) => {
    const letter = cloneTemplate(word, '[data-letter-template]', HTMLElement);
    letter.textContent = character;
    return letter;
  });
  findHtml(word, '[data-word-text]').textContent = text;
  findHtml(word, '[data-letters]').replaceChildren(...letters);
  word.style.setProperty('--letters', String(wordFitLetters(text)));
  return letters;
}
