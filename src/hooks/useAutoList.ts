import { useAutoAnimate } from "@formkit/auto-animate/react";

/**
 * Rows that arrive, leave or move do it visibly. Put the ref on the element
 * whose **direct children** are the rows.
 *
 * It animates changes and nothing else: the first paint of a long list is
 * immediate, and it honours `prefers-reduced-motion`.
 */
export function useAutoList<T extends HTMLElement>() {
  const [ref] = useAutoAnimate<T>({
    duration: 260,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  });
  return ref;
}
