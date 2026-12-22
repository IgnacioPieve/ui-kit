import { createPortal } from "react-dom";
import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { useDetailScreen, useShell } from "./shell-context";

export interface PageHeaderProps {
  /** The app's own "back": a `<Button asChild variant="ghost"><Link/></Button>`,
   * or a button when it has to flush an autosave before leaving. */
  back?: ReactNode;
  /** The name of the screen. It wraps; it is never cut. */
  title?: ReactNode;
  /** What is happening to **this** page (autosave, a state). Not an action. */
  status?: ReactNode;
  /** Buttons. In the bar on the phone, at the right above it. */
  actions?: ReactNode;
  /** More about the thing, under the title. */
  children?: ReactNode;
  art?: ReactNode;
  className?: string;
}

/**
 * The opening of a detail screen: the same field as the cover, holding a name
 * instead of a number. On the phone "back" and the actions take over the bar,
 * and the dock leaves.
 */
export function PageHeader({ back, title, status, actions, children, art, className }: PageHeaderProps) {
  const shell = useShell();
  useDetailScreen();
  if (!shell?.cover) return null;
  const { phone } = shell;
  const hasText = Boolean(title || status || children);
  return (
    <>
      {phone && shell.barStart && back && createPortal(back, shell.barStart)}
      {phone && shell.barEnd && actions && createPortal(actions, shell.barEnd)}
      {phone && shell.barFigure && title && createPortal(title, shell.barFigure)}
      {(hasText || !phone) &&
        createPortal(
          <section className={cn("cover", className)} data-size="title">
            {art && (
              <div aria-hidden className="cover-art">
                {art}
              </div>
            )}
            <div className="cover-text space-y-2">
              {!phone && (back || actions) && (
                <div className="cover-row -ml-3">
                  {back}
                  <div className="cover-row ml-auto">{actions}</div>
                </div>
              )}
              {title && <h1 className="cover-title">{title}</h1>}
              {status && <div className="flex min-h-5 items-center text-sm">{status}</div>}
              {children}
            </div>
          </section>,
          shell.cover,
        )}
    </>
  );
}
