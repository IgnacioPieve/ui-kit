import type { ReactNode } from "react";
import { cn } from "../lib/cn";

export interface SectionHeadingProps {
  /** An emoji or icon before the text. */
  icon?: ReactNode;
  children: ReactNode;
  /** Buttons, at the right. */
  actions?: ReactNode;
  className?: string;
}

/** The title of a section inside a page. */
export function SectionHeading({ icon, children, actions, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex min-h-9 flex-wrap items-center justify-between gap-2", className)}>
      <h2 className="flex items-center gap-2 text-[1.3125rem] font-bold leading-7 tracking-[-0.022em]">
        {icon && <span aria-hidden>{icon}</span>}
        {children}
      </h2>
      {actions}
    </div>
  );
}

export interface MonthHeadingProps {
  children: ReactNode;
  /** At the right: how many, how much. */
  aside?: ReactNode;
  className?: string;
}

/** The heading of a month's rows. It holds its place while they scroll by. */
export function MonthHeading({ children, aside, className }: MonthHeadingProps) {
  return (
    <div className={cn("sticky-heading flex items-baseline justify-between gap-3 pb-2 pt-3", className)}>
      <h2 className="text-[1.3125rem] font-bold leading-7 tracking-[-0.022em]">{children}</h2>
      {aside && <span className="text-sm tabular-nums text-muted-foreground">{aside}</span>}
    </div>
  );
}
