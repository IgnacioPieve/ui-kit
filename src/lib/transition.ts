import { flushSync } from "react-dom";

type TransitionDocument = Document & {
  startViewTransition?: (update: () => Promise<void>) => { finished: Promise<void> };
};

/**
 * Runs an update inside a View Transition, so an element that carries the same
 * `view-transition-name` before and after travels between both places.
 * Without support —or with reduced motion— the update simply happens.
 *
 * `arrival` is a selector for the element at the other end: a lazy route paints
 * its fallback first, and the picture has to wait (briefly) for the real one.
 */
export function withViewTransition(update: () => void, arrival?: string): Promise<void> {
  const doc = document as TransitionDocument;
  if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update();
    return Promise.resolve();
  }
  return doc.startViewTransition(async () => {
    flushSync(update);
    const limit = performance.now() + 350;
    while (arrival && !document.querySelector(arrival) && performance.now() < limit)
      await new Promise((resolve) => setTimeout(resolve, 16));
  }).finished.catch(() => undefined);
}
