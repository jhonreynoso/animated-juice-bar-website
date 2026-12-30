import { describe, expect, it } from 'vitest';
import { defaultSelection, type CupSelection } from '../../data/cup-options';
import { orderText, orderTotal, toggleExtra } from './order';
import { isOptionSelected, NO_BLEND, selectOption } from './selection';

const plainOrange: CupSelection = { base: 0, blend: null, extras: [], size: 'medium' };

describe('orderTotal', () => {
  it('is the price of the fruit when nothing is added', () => {
    expect(orderTotal(plainOrange)).toBe(180);
  });

  it('adds the blend, the extras and the size', () => {
    expect(
      orderTotal({ base: 0, blend: 1, extras: ['ice', 'mint', 'chia', 'slice'], size: 'large' }),
    ).toBe(180 + 50 + 15 + 25 + 20 + 60);
  });

  it('does not charge for mixing a fruit with itself', () => {
    expect(orderTotal({ ...plainOrange, blend: 0 })).toBe(180);
  });
});

describe('orderText', () => {
  it('describes a plain juice', () => {
    expect(orderText(plainOrange)).toBe(
      'Hola, quiero un jugo mediano de naranja. Total: RD$ 180. (Demostración: no se envió nada.)',
    );
  });

  it('lists the extras in menu order, whatever the order of the clicks', () => {
    expect(orderText({ base: 2, blend: 4, extras: ['slice', 'ice'], size: 'large' })).toBe(
      'Hola, quiero un jugo grande de limón con kiwi, con hielo, rodaja en el borde. Total: RD$ 290. (Demostración: no se envió nada.)',
    );
  });
});

describe('selection', () => {
  it('turns an extra on and off', () => {
    const withMint = toggleExtra(plainOrange, 'mint');
    expect(withMint.extras).toEqual(['mint']);
    expect(toggleExtra(withMint, 'mint').extras).toEqual([]);
  });

  it('changes only the group that was pressed', () => {
    expect(selectOption(defaultSelection, 'size', 'large')).toEqual({
      ...defaultSelection,
      size: 'large',
    });
    expect(selectOption(defaultSelection, 'blend', NO_BLEND).blend).toBeNull();
  });

  it('shows "no blend" as selected when both fruits are the same', () => {
    const sameFruit = { ...plainOrange, blend: 0 };
    expect(isOptionSelected(sameFruit, 'blend', NO_BLEND)).toBe(true);
    expect(isOptionSelected(sameFruit, 'blend', '0')).toBe(false);
  });

  it('rejects options that are not in the data', () => {
    expect(() => selectOption(defaultSelection, 'size', 'huge')).toThrow('Unknown option: huge');
  });
});
