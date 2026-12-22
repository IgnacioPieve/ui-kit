import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { Label } from "./ui/label";

export interface FieldProps {
  label: string;
  /** Para que el `<label>` apunte al control cuando es uno solo. */
  htmlFor?: string;
  children: ReactNode;
  className?: string;
}

/**
 * A control with its title above it. The label is `block` so an inline child does
 * not end up beside it, and `min-w-0` lets the field narrow inside a grid.
 */
export function Field({ label, htmlFor, children, className }: FieldProps) {
  return (
    <div className={cn("min-w-0 space-y-2", className)}>
      <Label className="block" htmlFor={htmlFor}>
        {label}
      </Label>
      {children}
    </div>
  );
}
