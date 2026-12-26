import { createContext, useContext, useLayoutEffect } from "react";

export interface ShellSlots {
  phone: boolean;
  /** Where `Cover` and `PageHeader` render: above the sheet, on the field. */
  cover: HTMLElement | null;
  barStart: HTMLElement | null;
  barEnd: HTMLElement | null;
  /** What the bar shows once the cover has scrolled away: the name of the screen
   * or a pinned number. Empty, the brand stays. */
  barFigure: HTMLElement | null;
  dockAction: HTMLElement | null;
  /** A detail screen: the bar holds "back", and the dock gets out of the way. */
  setDetail: (detail: boolean) => void;
}

export const ShellContext = createContext<ShellSlots | null>(null);

export const useShell = () => useContext(ShellContext);

/** Marks the current screen as a detail for as long as the caller is mounted. */
export function useDetailScreen(active = true) {
  const setDetail = useShell()?.setDetail;
  useLayoutEffect(() => {
    if (!active || !setDetail) return;
    setDetail(true);
    return () => setDetail(false);
  }, [active, setDetail]);
}
