import { cn } from "../lib/cn";
import { Skeleton } from "./ui/skeleton";

export interface SkeletonListProps {
  /** Cuántas filas fantasma. Las que entren en una pantalla, no más. */
  count?: number;
  /** Clases de cada fila; sirve sobre todo para darle el alto de la de verdad. */
  className?: string;
}

/** The list while it loads: a few rows, as tall as the real ones will be. */
export function SkeletonList({ count = 3, className }: SkeletonListProps) {
  return (
    <div className="space-y-3" aria-hidden>
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} className={cn("h-16 w-full", className)} />
      ))}
    </div>
  );
}
