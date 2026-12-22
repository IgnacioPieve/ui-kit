import type { CSSProperties } from "react";
import { cn } from "../lib/cn";

export interface FigureProps {
  /** Already formatted: "$ 1,234.50", "48", "US$ 20.00". */
  children: string;
  /** Sizes this figure as if it were as long as another: figures shown side by
   * side share one size. */
  like?: string;
  className?: string;
}

// symbol · integer part · decimals (a dot and exactly two digits, the kit's format)
const PARTS = /^([^\d]*)([\d,.]*?)(\.\d{2})?$/;

/** What it takes up: the cents are drawn at half size. */
function length(text: string): number {
  const [, symbol = "", whole = text, cents = ""] = PARTS.exec(text.trim()) ?? [];
  return symbol.trim().length + whole.length + cents.length / 2;
}

/** Long amounts get narrower and then smaller. They are never cut. */
function fit(length: number): CSSProperties {
  const [size, width] =
    length <= 6 ? [60, "108%"] : length <= 9 ? [52, "102%"] : length <= 12 ? [42, "96%"] : [34, "90%"];
  return { "--fig": size, "--fig-wdth": width } as CSSProperties;
}

/**
 * The number a screen is about.
 *
 * The symbol and the cents step back so the amount reads at a glance, and each
 * digit rolls to its new value **when the value changes** — never on load, and
 * never through made-up numbers in between.
 */
export function Figure({ children, like, className }: FigureProps) {
  const [, symbol = "", whole = "", cents = ""] = PARTS.exec(children.trim()) ?? ["", "", children];
  const glyphs = [...whole];
  return (
    <span className={cn("figure", className)} style={fit(like ? length(like) : length(children))}>
      <span className="sr-only">{children}</span>
      <span aria-hidden className="contents">
        {symbol.trim() && <span className="figure-symbol">{symbol.trim()}</span>}
        {glyphs.map((glyph, index) => {
          // Keyed from the right: the units stay the units when a digit is added.
          const key = glyphs.length - index;
          return /\d/.test(glyph) ? <Digit key={key} value={Number(glyph)} /> : <span key={key}>{glyph}</span>;
        })}
        {cents && <span className="figure-cents">{cents}</span>}
      </span>
    </span>
  );
}

function Digit({ value }: { value: number }) {
  return (
    <span className="digit">
      <span style={{ transform: `translateY(${-value}em)` }}>
        {Array.from({ length: 10 }, (_, digit) => (
          <span key={digit}>{digit}</span>
        ))}
      </span>
    </span>
  );
}
