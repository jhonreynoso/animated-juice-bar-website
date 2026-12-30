/** The giant word is sized to fill the width; shorter words stop growing at this many letters. */
const WORD_FIT_MIN_LETTERS = 3;

/** Splits by what a reader sees as a letter, so accents and emojis stay whole. */
export function splitLetters(word: string): string[] {
  const segmenter = new Intl.Segmenter('es', { granularity: 'grapheme' });
  return Array.from(segmenter.segment(word), ({ segment }) => segment);
}

/** Number of letters used to calculate the font size of the giant word. */
export function wordFitLetters(word: string): number {
  return Math.max(splitLetters(word).length, WORD_FIT_MIN_LETTERS);
}
