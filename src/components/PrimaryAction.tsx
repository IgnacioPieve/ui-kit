import { createPortal } from "react-dom";
import type { ReactNode } from "react";
import { useShell } from "./shell-context";

/**
 * The screen's main action. On the phone it leaves the page and docks at the
 * thumb; above it, it stays where it was written.
 *
 * Takes one `<Button>` (or `<Button asChild><Link/></Button>`) with an icon and
 * its text in a `<span>`: the dock hides the span and keeps it for a reader.
 */
export function PrimaryAction({ children }: { children: ReactNode }) {
  const shell = useShell();
  if (!shell?.phone) return <>{children}</>;
  return shell.dockAction ? createPortal(children, shell.dockAction) : null;
}
