import { createPortal } from "react-dom";
import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { Figure } from "./Figure";
import { useShell } from "./shell-context";

export interface CoverProps {
  /** For a screen with no number of its own: its name, in a shorter cover. */
  title?: string;
  /** What the number is. Plain words, sentence case. */
  label?: ReactNode;
  /** The number, already formatted. It is drawn as a `Figure`. */
  value?: string;
  /** One line under it. */
  detail?: ReactNode;
  /** Secondary figures: under the number on the phone, at its right above it. */
  aside?: ReactNode;
  /** One of the `Art*` drawings, made from the screen's own data. */
  art?: ReactNode;
  /** Keep `label` and `value` in view once the cover scrolled away. Only for a
   * number that changes with what is done further down the page. */
  pinned?: boolean;
  /** Replaces the text block, for a cover that is itself a control. */
  children?: ReactNode;
  className?: string;
}

/**
 * The opening of a screen: a full field of the app's colour with the number you
 * came for, and a drawing made of your own data growing from the right edge.
 *
 * It renders into the shell, above the sheet, wherever it is written.
 */
export function Cover({
  title,
  label,
  value,
  detail,
  aside,
  art,
  pinned = false,
  children,
  className,
}: CoverProps) {
  const shell = useShell();
  if (!shell?.cover) return null;
  // A number never goes up alone: away from its cover, nobody knows what it is.
  const reminder =
    pinned && value !== undefined ? (
      <span className="bar-pinned">
        {label && <span className="bar-pinned-label">{label}</span>}
        <span className="tabular-nums">{value}</span>
      </span>
    ) : (
      shell.phone && title
    );
  return (
    <>
      {createPortal(
        <section className={cn("cover", className)} data-size={title ? "title" : undefined}>
          {art && (
            <div aria-hidden className="cover-art">
              {art}
            </div>
          )}
          {children ?? (
            <div className="cover-text">
              {title && <h1 className="cover-title">{title}</h1>}
              {label && <h1 className="cover-label">{label}</h1>}
              {value !== undefined && (
                <p className="mt-1.5">
                  <Figure>{value}</Figure>
                </p>
              )}
              {detail && <div className="cover-detail">{detail}</div>}
            </div>
          )}
          {aside && <div className="cover-aside">{aside}</div>}
        </section>,
        shell.cover,
      )}
      {reminder && shell.barFigure && createPortal(reminder, shell.barFigure)}
    </>
  );
}

export interface CoverStatProps {
  label: ReactNode;
  value: ReactNode;
  hint?: ReactNode;
}

/** A secondary figure for the cover's `aside`. */
export function CoverStat({ label, value, hint }: CoverStatProps) {
  return (
    <div className="min-w-0">
      <p className="text-[13px] leading-5 text-white/85">{label}</p>
      <p className="truncate text-lg font-semibold tabular-nums leading-6 tracking-tight">{value}</p>
      {hint && <div className="text-[13px] leading-5 text-white/85">{hint}</div>}
    </div>
  );
}
