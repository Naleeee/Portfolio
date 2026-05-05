type ObserverCallback = (entry: IntersectionObserverEntry) => void;

const callbacks = new Map<Element, ObserverCallback>();

let observer: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const cb = callbacks.get(entry.target);
          if (cb) cb(entry);
        }
      },
      { root: null, rootMargin: "0px", threshold: 0.1 },
    );
  }
  return observer;
}

export function observe(el: Element, callback: ObserverCallback) {
  callbacks.set(el, callback);
  getObserver().observe(el);
}

export function unobserve(el: Element) {
  callbacks.delete(el);
  getObserver().unobserve(el);
  if (callbacks.size === 0 && observer) {
    observer.disconnect();
    observer = null;
  }
}
