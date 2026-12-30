import { find } from '../lib/dom';
import { VIEW_SIZE, strandShape, wedgeOffset, type Drop, type Strand } from './geometry';

/** Shows or hides a part of the drawing. SVG elements have no `hidden` attribute. */
function setVisible(element: SVGElement, isVisible: boolean): void {
  element.setAttribute('display', isVisible ? 'inline' : 'none');
}

function placeDrop(element: SVGElement, drop: Drop | null): void {
  setVisible(element, drop !== null);
  if (!drop) return;
  element.setAttribute('transform', `translate(${drop.x} ${drop.y}) scale(${drop.radius})`);
}

/** Connects a strand with its markup. Returns the function that draws it. */
export function createStrandView(root: SVGElement, strand: Strand): (pull: number) => void {
  const findPart = (name: string): SVGElement => find(root, `[data-${name}]`, SVGElement);
  const stretched = findPart('stretched');
  const body = findPart('body');
  const shine = findPart('shine');
  const fruitPuddle = findPart('fruit-puddle');
  const wedgePuddle = findPart('wedge-puddle');
  const middleDrop = findPart('middle-drop');
  const fallingDrop = findPart('falling-drop');
  const hangingDrop = findPart('hanging-drop');

  return (pull) => {
    const shape = strandShape(strand, pull);
    setVisible(stretched, shape.state === 'stretched');
    placeDrop(fallingDrop, shape.state === 'broken' ? shape.fallingDrop : null);
    placeDrop(hangingDrop, shape.state === 'broken' ? shape.hangingDrop : null);
    if (shape.state !== 'stretched') return;

    const { puddles, puddleAngle } = shape;
    body.setAttribute('d', shape.body);
    shine.setAttribute('d', shape.shine.path);
    shine.setAttribute('stroke-width', String(shape.shine.width));
    fruitPuddle.setAttribute('transform', placePuddle(puddles.fruit, puddleAngle));
    wedgePuddle.setAttribute('transform', placePuddle(puddles.wedge, puddleAngle));
    placeDrop(middleDrop, shape.drop);
  };
}

function placePuddle({ x, y }: { x: number; y: number }, angle: number): string {
  return `translate(${x} ${y}) rotate(${angle})`;
}

/** The wedge as GSAP percentages of its own size. */
export function wedgePosition(pull: number): { xPercent: number; yPercent: number } {
  const { x, y } = wedgeOffset(pull);
  return { xPercent: (x / VIEW_SIZE) * 100, yPercent: (y / VIEW_SIZE) * 100 };
}
