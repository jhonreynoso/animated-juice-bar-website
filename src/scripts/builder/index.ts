import { defaultSelection } from '../../data/cup-options';
import { formatPrice } from '../../lib/price';
import { find, findAllHtml, findHtml, onButtonClick, setPressed } from '../lib/dom';
import { createCupDrawing } from './cup-drawing';
import { orderText, orderTotal } from './order';
import { isOptionSelected, parseGroup, selectOption } from './selection';

/** Cup builder: the buttons change the selection, and the drawing and the total follow it. */
export function initBuilder(section: HTMLElement): void {
  const total = findHtml(section, '[data-total]');
  const order = findHtml(section, '[data-order]');
  const drawing = createCupDrawing(find(section, '[data-cup-drawing]', SVGSVGElement));
  const options = findAllHtml(section, '[data-option-group]').map(readOption);
  let selection = defaultSelection;

  onButtonClick(section, '[data-option-group]', (button) => {
    const { group, value } = readOption(button);
    selection = selectOption(selection, group, value);
    options.forEach((option) => {
      setPressed(option.button, isOptionSelected(selection, option.group, option.value));
    });
    total.textContent = formatPrice(orderTotal(selection));
    order.textContent = '';
    drawing.draw(selection);
    if (group !== 'extras') drawing.wobble();
  });
  onButtonClick(section, '[data-prepare-order]', () => {
    order.textContent = orderText(selection);
  });

  drawing.draw(selection, { isAnimated: false });
}

function readOption(button: HTMLElement) {
  const { optionGroup = '', optionValue = '' } = button.dataset;
  return { button, group: parseGroup(optionGroup), value: optionValue };
}
