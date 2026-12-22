import { useState, type ComponentType, type ReactNode } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { cn } from "../lib/cn";
import { labels } from "../labels";
import { useIndicator } from "../hooks/useIndicator";
import { Button } from "./ui/button";

export interface FilterToolbarProps {
  /** The search field. Give it `className="flex-1"`. */
  search?: ReactNode;
  /** An action beside the search. The main one goes in a `PrimaryAction`. */
  action?: ReactNode;
  /** Controls always in sight: the ones used every day. */
  children?: ReactNode;
  /** The occasional ones, behind "Filtros". Each child is a cell of a
   * two-column grid; `sm:col-span-2` takes both. */
  panel?: ReactNode;
  /** How many filters are on: the number on the button. */
  activeCount?: number;
  /** Shows "Limpiar filtros" while any is on. */
  onClear?: () => void;
  /** At the right; usually the result count. */
  results?: ReactNode;
  defaultOpen?: boolean;
  filtersLabel?: string;
  clearLabel?: string;
  className?: string;
}

/**
 * Search and filter, the same way everywhere, with no box around it.
 *
 * On the phone the occasional filters open under a button. Inside a `.split`
 * page on a wide screen the whole bar becomes a side column that stays in view,
 * with every filter open.
 */
export function FilterToolbar({
  search,
  action,
  children,
  panel,
  activeCount = 0,
  onClear,
  results,
  defaultOpen = false,
  filtersLabel = labels.filters,
  clearLabel = labels.clearFilters,
  className,
}: FilterToolbarProps) {
  const [open, setOpen] = useState(defaultOpen);
  const clearable = Boolean(onClear) && activeCount > 0;
  const hasResults = results !== undefined && results !== null;

  return (
    <div className={cn("filters", className)}>
      {(search || action || panel) && (
        <div className="filters-search">
          {search}
          {panel && (
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={filtersLabel}
              title={filtersLabel}
              className={cn(
                "filters-toggle press relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                open || activeCount > 0
                  ? "bg-primary/12 text-primary"
                  : "bg-foreground/[0.06] text-foreground hover:bg-foreground/10",
              )}
            >
              <SlidersHorizontal className="h-[1.125rem] w-[1.125rem]" />
              {activeCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">
                  {activeCount}
                </span>
              )}
            </button>
          )}
          {action && <div className="filters-action shrink-0">{action}</div>}
        </div>
      )}

      {children && <div className="flex min-w-0 flex-wrap items-center gap-2">{children}</div>}

      {panel && (
        <div className="ui-reveal filters-panel" data-open={open}>
          <div>
            <div className="grid gap-5 pb-2 pt-1 sm:grid-cols-2">{panel}</div>
          </div>
        </div>
      )}

      {(clearable || hasResults) && (
        <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-3">
          <span className="text-sm tabular-nums text-muted-foreground">{results}</span>
          {clearable && (
            <Button variant="ghost" size="sm" onClick={onClear} className="-mr-3 text-primary">
              <X />
              {clearLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

export interface FilterChipProps {
  selected: boolean;
  onClick: () => void;
  icon?: ReactNode;
  children: ReactNode;
  title?: string;
  className?: string;
}

/** An independent yes or no. For exclusive answers, `FilterChipGroup`. */
export function FilterChip({ selected, onClick, icon, children, title, className }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      title={title}
      className={cn(
        "press inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4 [&_svg]:shrink-0",
        selected
          ? "bg-primary text-primary-foreground"
          : "bg-foreground/[0.06] text-foreground hover:bg-foreground/10",
        className,
      )}
    >
      {icon && <span aria-hidden>{icon}</span>}
      {children}
    </button>
  );
}

export interface FilterChipOption<T extends string> {
  value: T;
  label: ReactNode;
  icon?: ComponentType<{ className?: string }>;
  /** The colour of the text while chosen. */
  activeClassName?: string;
  title?: string;
}

export interface FilterChipGroupProps<T extends string> {
  /** For a screen reader. */
  label: string;
  options: FilterChipOption<T>[];
  /** `null` is "any", the natural state of a filter. */
  value: T | null;
  onChange: (next: T | null) => void;
  className?: string;
}

/**
 * One question and its answers. Tapping the chosen answer clears it, which is
 * why this is not a `ToggleGroup`. It scrolls inside itself when it does not fit.
 */
export function FilterChipGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: FilterChipGroupProps<T>) {
  const { container, indicator } = useIndicator<HTMLDivElement>(value);
  return (
    <div
      ref={container}
      role="group"
      aria-label={label}
      className={cn(
        "chip-group no-scrollbar relative inline-flex max-w-full items-center overflow-x-auto rounded-[0.875rem] bg-foreground/[0.06] p-1",
        className,
      )}
    >
      <span ref={indicator} aria-hidden className="indicator ui-thumb" />
      {options.map((option) => {
        const active = option.value === value;
        const Icon = option.icon;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            data-active={active}
            title={option.title}
            onClick={() => onChange(active ? null : option.value)}
            className={cn(
              "press relative z-[1] inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[0.6875rem] px-3.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
              active
                ? (option.activeClassName ?? "text-foreground")
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {Icon && <Icon className="h-4 w-4" />}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
