import { describe, expect, it } from 'vitest';
import { cravings } from './cravings';
import { defaultSelection } from './cup-options';
import { flavors } from './flavors';

/** Catches the usual slip when changing the menu: a list that points to a removed flavor. */
describe('links to the list of flavors', () => {
  it.each(cravings)('"$word" suggests a flavor that exists', ({ flavor }) => {
    expect(flavors[flavor]).toBeDefined();
  });

  it('opens the builder with flavors that exist', () => {
    expect(flavors[defaultSelection.base]).toBeDefined();
    expect(flavors[defaultSelection.blend ?? defaultSelection.base]).toBeDefined();
  });
});
