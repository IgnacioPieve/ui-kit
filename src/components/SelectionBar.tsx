import type { ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "../lib/cn";
import { labels } from "../labels";
import { Button } from "./ui/button";

export interface SelectionBarProps {
  /** Cuántas filas hay tildadas. En 0 la barra no existe. */
  count: number;
  /** El renglón chico: "3 facturas seleccionadas". Lo escribe la app. */
  label: ReactNode;
  /** El renglón grande: lo que suman. Ya formateado — el kit no sabe de plata. */
  total?: ReactNode;
  /** Acciones sobre lo tildado (normalmente un `<Button size="sm" />`). */
  children?: ReactNode;
  onClear: () => void;
  clearLabel?: string;
  className?: string;
}

/**
 * What is selected: how many rows, what they add up to and what can be done with
 * them. It takes the dock's place at the bottom edge while it is there, and
 * leaves room so it never covers the last row.
 */
export function SelectionBar({
  count,
  label,
  total,
  children,
  onClear,
  clearLabel = labels.clearSelection,
  className,
}: SelectionBarProps) {
  if (count === 0) return null;

  return (
    <>
      <div aria-hidden className="h-20" />
      <div
        data-bottom-bar
        className="ui-bar-in pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-4"
      >
        <div
          role="status"
          className={cn(
            "pointer-events-auto on-field flex max-w-full items-center gap-3 rounded-[1.5rem] bg-field p-2.5 pl-5 shadow-[0_16px_40px_-10px_oklch(var(--field)/0.7)]",
            className
          )}
        >
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-xs text-muted-foreground">
              {label}
            </span>
            {total != null && (
              <span className="truncate text-lg font-bold tabular-nums tracking-tight">{total}</span>
            )}
          </div>

          {children}

          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClear}
            aria-label={clearLabel}
            title={clearLabel}
            className="shrink-0"
          >
            <X />
          </Button>
        </div>
      </div>
    </>
  );
}
