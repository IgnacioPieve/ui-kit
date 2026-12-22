import type { ReactNode } from "react";
import { cn } from "../lib/cn";

export interface FormActionsProps {
  children: ReactNode;
  className?: string;
}

/**
 * The foot of an editor: pinned above the home indicator on the phone, one more
 * row on anything wider. The negative margin is exactly the sheet's padding.
 */
export function FormActions({ children, className }: FormActionsProps) {
  return (
    <div
      data-bottom-bar
      className={cn(
        "sticky bottom-0 z-20 -mx-4 flex flex-wrap items-center gap-3 bg-background/90 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl",
        "md:static md:mx-0 md:bg-transparent md:p-0 md:backdrop-blur-none",
        className
      )}
    >
      {children}
    </div>
  );
}
