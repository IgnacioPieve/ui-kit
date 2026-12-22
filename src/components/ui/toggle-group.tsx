import * as React from "react";
import { cn } from "../../lib/cn";
import { useIndicator } from "../../hooks/useIndicator";

export interface ToggleGroupOption<T extends string> {
  value: T;
  /** What is seen: text, an icon, or both. */
  label: React.ReactNode;
  /** Accessible text when the label is only an icon. */
  title?: string;
  disabled?: boolean;
}

export interface ToggleGroupProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: ToggleGroupOption<T>[];
  size?: "sm" | "default";
  /** Takes the whole width, in equal parts. */
  block?: boolean;
  className?: string;
  /** The group's name for a screen reader. */
  label?: string;
}

/**
 * Segmented control: a few exclusive options with one always chosen, and a pill
 * that slides to it. With more than four, or if they do not fit, use a `Select`.
 */
export function ToggleGroup<T extends string>({
  value,
  onChange,
  options,
  size = "default",
  block = false,
  className,
  label,
}: ToggleGroupProps<T>) {
  const { container, indicator } = useIndicator<HTMLDivElement>(value);
  return (
    <div
      ref={container}
      role="group"
      aria-label={label}
      className={cn(
        "relative inline-flex items-center rounded-[0.875rem] bg-foreground/[0.06] p-1",
        block && "flex w-full",
        className,
      )}
    >
      <span ref={indicator} aria-hidden className="indicator ui-thumb" />
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            title={option.title}
            aria-label={option.title}
            aria-pressed={selected}
            data-active={selected}
            disabled={option.disabled}
            onClick={() => onChange(option.value)}
            className={cn(
              "press relative z-[1] inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[0.6875rem] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[1.125rem] [&_svg]:shrink-0",
              size === "sm" ? "h-9 min-w-10 px-3 text-sm" : "h-10 min-w-11 px-4 text-[0.9375rem]",
              block && "flex-1",
              selected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
