import { useLayoutEffect, useRef } from "react";

/**
 * Drives the pill that travels behind the chosen option.
 *
 * Measures the child carrying `data-active="true"` and writes its box onto the
 * indicator, so CSS can animate between the two. The first placement is not
 * animated: a pill that flies in from the corner on load is noise.
 */
export function useIndicator<T extends HTMLElement>(active: unknown) {
  const container = useRef<T>(null);
  const indicator = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = container.current;
    const pill = indicator.current;
    if (!root || !pill) return;
    let frame = 0;
    const place = () => {
      const target = root.querySelector<HTMLElement>('[data-active="true"]');
      if (!target) {
        pill.dataset.ready = "false";
        pill.dataset.animate = "false";
        return;
      }
      pill.style.width = `${target.offsetWidth}px`;
      pill.style.height = `${target.offsetHeight}px`;
      pill.style.transform = `translate(${target.offsetLeft}px, ${target.offsetTop}px)`;
      if (pill.dataset.ready !== "true") {
        pill.dataset.ready = "true";
        frame = requestAnimationFrame(() => (pill.dataset.animate = "true"));
      }
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(root);
    for (const child of root.children) if (child !== pill) observer.observe(child);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [active]);

  return { container, indicator };
}
