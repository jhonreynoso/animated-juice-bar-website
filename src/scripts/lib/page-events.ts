/** Messages between sections, so none of them has to reach into another one's markup. */
interface PageEvents {
  /** Someone asked to see this flavor on the cover. */
  'flavor:requested': number;
  /** The cover now shows this flavor. */
  'flavor:changed': number;
}

export function emit<Name extends keyof PageEvents>(name: Name, detail: PageEvents[Name]): void {
  document.dispatchEvent(new CustomEvent(name, { detail }));
}

export function listen<Name extends keyof PageEvents>(
  name: Name,
  handler: (detail: PageEvents[Name]) => void,
): void {
  document.addEventListener(name, (event) => {
    if (event instanceof CustomEvent) handler(event.detail as PageEvents[Name]);
  });
}
