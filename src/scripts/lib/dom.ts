type ElementType<T extends Element> = abstract new (...args: never[]) => T;

function checkType<T extends Element>(element: Element | null, type: ElementType<T>, name: string) {
  if (element instanceof type) return element;
  throw new Error(`Expected ${name} to be a ${type.name}`);
}

/** Like `querySelector`, but fails with a clear message instead of returning `null`. */
export function find<T extends Element>(
  root: ParentNode,
  selector: string,
  type: ElementType<T>,
): T {
  return checkType(root.querySelector(selector), type, `"${selector}"`);
}

export function findHtml(root: ParentNode, selector: string): HTMLElement {
  return find(root, selector, HTMLElement);
}

export function findAllHtml(root: ParentNode, selector: string): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(selector)];
}

/** Copies the only element inside a `<template>`. */
export function cloneTemplate<T extends Element>(
  root: ParentNode,
  selector: string,
  type: ElementType<T>,
): T {
  const { content } = find(root, selector, HTMLTemplateElement);
  // importNode, not cloneNode: template content belongs to a document without a window.
  const copy = document.importNode(content, true).firstElementChild;
  return checkType(copy, type, `the content of "${selector}"`);
}

/** Runs `action` with the matching button when it, or anything inside it, is clicked. */
export function onButtonClick(
  root: HTMLElement,
  selector: string,
  action: (button: HTMLElement) => void,
): void {
  root.addEventListener('click', (event) => {
    const button = closestElement(event.target, selector);
    if (button) action(button);
  });
}

export function closestElement(target: EventTarget | null, selector: string): HTMLElement | null {
  return target instanceof Element ? target.closest<HTMLElement>(selector) : null;
}

export function setPressed(button: HTMLElement, isPressed: boolean): void {
  button.setAttribute('aria-pressed', String(isPressed));
}
