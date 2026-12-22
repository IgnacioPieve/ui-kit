import { Search, X } from "lucide-react";
import { Input } from "./ui/input";
import { cn } from "../lib/cn";
import { labels } from "../labels";

export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  /** Muestra una X para vaciar el campo cuando tiene contenido. */
  clearable?: boolean;
  clearLabel?: string;
  /**
   * Toma el foco al montarse. Para un buscador dentro de un diálogo: se abre
   * para escribir, y obligar a hacer un click más es puro trámite.
   */
  autoFocus?: boolean;
}

/** Search field. It brings no width: how a row is shared is up to the row. */
export function SearchInput({
  value,
  onChange,
  placeholder = labels.search,
  className,
  clearable = true,
  clearLabel = labels.clear,
  autoFocus,
}: SearchInputProps) {
  return (
    <div className={cn("relative", className)}>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-[1.125rem] w-[1.125rem] -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className={cn("rounded-full border-transparent bg-foreground/[0.06] pl-11", clearable && value && "pr-11")}
      />
      {clearable && value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label={clearLabel}
          title={clearLabel}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
