import { useEffect, useLayoutEffect, useRef } from "react";

const positions = new Map<string, number>();
const entryKey = () => (window.history.state?.key as string | undefined) ?? "first";

/**
 * A new screen starts at the top; going back returns to where you were.
 *
 * `BrowserRouter` does neither. The saved position is retried for a moment
 * because the list may still be laying out when the route changes.
 */
export function useScrollMemory(pathname: string | undefined) {
  const entry = useRef(entryKey());
  const path = useRef(pathname);
  const frame = useRef(0);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    const remember = () => positions.set(entry.current, window.scrollY);
    window.addEventListener("scroll", remember, { passive: true });
    return () => {
      cancelAnimationFrame(frame.current);
      window.removeEventListener("scroll", remember);
    };
  }, []);

  // No dependencies: a filter in the URL replaces the history entry, and its
  // new key has to inherit the position even though the path is the same.
  useLayoutEffect(() => {
    const key = entryKey();
    if (key === entry.current && pathname === path.current) return;
    entry.current = key;
    if (pathname === path.current) {
      positions.set(key, window.scrollY);
      return;
    }
    path.current = pathname;
    cancelAnimationFrame(frame.current);
    const target = positions.get(key) ?? 0;
    window.scrollTo(0, target);
    if (target === 0) return;
    const start = performance.now();
    const retry = () => {
      if (Math.abs(window.scrollY - target) < 2 || performance.now() - start > 700) return;
      window.scrollTo(0, target);
      frame.current = requestAnimationFrame(retry);
    };
    frame.current = requestAnimationFrame(retry);
  });
}
