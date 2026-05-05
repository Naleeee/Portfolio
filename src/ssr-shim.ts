if (import.meta.env.SSR && typeof globalThis.window !== "undefined") {
  const w = globalThis.window as Window & typeof globalThis;
  if (typeof w.matchMedia !== "function") {
    w.matchMedia = (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList;
  }

  const originalWarn = console.warn;
  console.warn = (...args: unknown[]) => {
    if (typeof args[0] === "string" && args[0].includes("[csstree-match]")) return;
    originalWarn(...args);
  };
}
