import type { ComponentType, ReactNode } from "react";
import { cn } from "../lib/cn";

export interface EmptyStateProps {
  icon?: ComponentType<{ className?: string }>;
  title: string;
  description?: string;
  /** Acción sugerida (normalmente un `<Button />`). */
  action?: ReactNode;
  className?: string;
}

/** An empty list, or a search with no results. */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "ui-rise flex flex-col items-center px-6 py-14 text-center sm:py-20",
        className,
      )}
    >
      {Icon && (
        <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-[1.375rem] bg-primary/12">
          <Icon aria-hidden className="h-7 w-7 text-primary" />
        </span>
      )}
      <p className="text-xl font-bold tracking-tight">{title}</p>
      {description && (
        <p className="mt-1.5 max-w-[34ch] text-[0.9375rem] text-muted-foreground">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
