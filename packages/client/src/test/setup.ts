import "@testing-library/jest-dom/vitest";

// Node 25+ trae un localStorage/sessionStorage global propio (Web Storage de Node) que, sin
// --localstorage-file, queda undefined y tapa al de jsdom. Reapuntamos a los de jsdom.
const jsdomWindow = (globalThis as { jsdom?: { window: Window } }).jsdom?.window;
if (jsdomWindow) {
  for (const key of ["localStorage", "sessionStorage"] as const) {
    if (!globalThis[key]) {
      Object.defineProperty(globalThis, key, { value: jsdomWindow[key], configurable: true, writable: true });
    }
  }
}

// jsdom no implementa matchMedia; lo necesitan useTheme (prefers-color-scheme)
// y cualquier chequeo de tema del sistema.
if (!window.matchMedia) {
  window.matchMedia = (query: string): MediaQueryList =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}
