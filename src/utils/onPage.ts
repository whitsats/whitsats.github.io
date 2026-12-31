// Astro executes bundled scripts once. Bind each new page's elements on swap
// and release listeners on document/window when that page leaves.
export function onPage<T extends HTMLElement>(
  selector: string,
  init: (element: T, signal: AbortSignal) => void,
) {
  function mount() {
    const element = document.querySelector<T>(selector);
    if (!element) return;
    const controller = new AbortController();
    document.addEventListener('astro:before-swap', () => controller.abort(), { once: true });
    init(element, controller.signal);
  }
  mount();
  document.addEventListener('astro:after-swap', mount);
}
