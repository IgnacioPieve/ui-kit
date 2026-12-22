import { useState, type CSSProperties } from "react";
import { cn } from "../lib/cn";

/**
 * Cover drawings. Each one is made from the screen's own data, which is why no
 * two apps —and no two days— look the same. They are decorative for a screen
 * reader: whatever they show is also written on the page.
 */

const order = (index: number) => ({ "--i": index }) as CSSProperties;

/** The drawing happens once per session, when the app opens. */
function useDrawOnce(name: string): boolean {
  const [draw] = useState(() => {
    const key = `pieve-art-${name}`;
    try {
      if (sessionStorage.getItem(key)) return false;
      sessionStorage.setItem(key, "1");
    } catch {
      return false;
    }
    return true;
  });
  return draw;
}

const share = (value: number, max: number) => (max > 0 ? Math.max(0, value) / max : 0);

export interface ArtColumnsProps {
  /** `solid` is what stands out; `soft` completes the column. */
  data: { solid: number; soft?: number }[];
}

/** A skyline: one column per month or per day. */
export function ArtColumns({ data }: ArtColumnsProps) {
  const draw = useDrawOnce("columns");
  const max = Math.max(...data.map((d) => d.solid + (d.soft ?? 0)), 0);
  return (
    <div className={cn("art art-columns", draw && "art-draw")}>
      {data.map((d, i) => (
        <span key={i} style={{ height: "100%", ...order(i) }}>
          {(d.soft ?? 0) > 0 && <i style={{ height: `${share(d.soft!, max) * 100}%`, opacity: 0.3 }} />}
          <i style={{ height: `${share(d.solid, max) * 100}%`, opacity: d.solid > 0 ? 0.92 : 0.25 }} />
        </span>
      ))}
    </div>
  );
}

/** A barcode whose bars are the lines of a receipt. */
export function ArtBarcode({ weights }: { weights: number[] }) {
  const draw = useDrawOnce("barcode");
  const max = Math.max(...weights, 0);
  return (
    <div className={cn("art art-barcode", draw && "art-draw")}>
      {weights.map((weight, i) => (
        <i
          key={i}
          style={{
            flexGrow: 1 + share(weight, max) * 7,
            opacity: 0.4 + share(weight, max) * 0.45,
            ...order(i),
          }}
        />
      ))}
    </div>
  );
}

export interface ArtDotsProps {
  /** `at` is 0 (oldest) to 1 (now); `weight` sizes the dot. */
  points: { at: number; weight?: number }[];
}

/** A line of time with a dot for each thing that happened on it. */
export function ArtDots({ points }: ArtDotsProps) {
  const draw = useDrawOnce("dots");
  return (
    <div className={cn("art art-dots", draw && "art-draw")}>
      {points.map(({ at, weight = 1 }, i) => {
        const size = 7 + Math.min(5, weight) * 5;
        return (
          <i
            key={i}
            style={{
              // Counted on what is left after the dot, so none crosses the edge.
              left: `calc((100% - ${size}px) * ${at})`,
              // Scattered, but always the same way: neighbours in time must not
              // sit on each other, and a dot must not move between visits.
              top: `calc((100% - ${size}px) * ${((i * 41) % 100) / 100})`,
              width: size,
              height: size,
              opacity: 0.35 + at * 0.6,
              ...order(i),
            }}
          />
        );
      })}
    </div>
  );
}

/** A landscape: the running total, step by step. */
export function ArtProfile({ values }: { values: number[] }) {
  const draw = useDrawOnce("profile");
  // Two points are a slope, not a landscape.
  if (values.length < 3) return null;
  const min = Math.min(...values, 0);
  const span = Math.max(...values, 0) - min || 1;
  const path = (scale: number) => {
    const points = values.map(
      (value, i) => [(i / (values.length - 1)) * 100, 100 - (8 + ((value - min) / span) * 74) * scale] as const,
    );
    const curve = points
      .slice(1)
      .map(([x, y], i) => {
        const [px, py] = points[i];
        const middle = (px + x) / 2;
        return `C${middle} ${py} ${middle} ${y} ${x} ${y}`;
      })
      .join(" ");
    return `M0 100 L${points[0][0]} ${points[0][1]} ${curve} L100 100 Z`;
  };
  return (
    <div className={cn("art art-profile", draw && "art-draw")}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d={path(1)} fill="currentColor" opacity={0.22} />
        <path d={path(0.68)} fill="currentColor" opacity={0.3} />
        <path d={path(0.36)} fill="currentColor" opacity={0.5} />
      </svg>
    </div>
  );
}

/** A two-part bar per item, against the right margin. */
export function ArtTracks({ items }: { items: { solid: number; soft: number }[] }) {
  const draw = useDrawOnce("tracks");
  const max = Math.max(...items.map((d) => d.solid + d.soft), 0);
  return (
    <div className={cn("art art-tracks", draw && "art-draw")}>
      {items.map((d, i) => (
        <span key={i} style={order(i)}>
          {d.soft > 0 && <i style={{ width: `${share(d.soft, max) * 100}%`, opacity: 0.32 }} />}
          {d.solid > 0 && <i style={{ width: `${share(d.solid, max) * 100}%`, opacity: 0.85 }} />}
        </span>
      ))}
    </div>
  );
}

/** A circle per pending thing, filled once it is done. Beyond `limit` it stops
 * counting: a wall of circles says nothing. */
export function ArtRings({ done, total, limit = 18 }: { done: number; total: number; limit?: number }) {
  const draw = useDrawOnce("rings");
  return (
    <div className={cn("art art-rings", draw && "art-draw")} data-many={Math.min(total, limit) > 8}>
      {Array.from({ length: Math.min(total, limit) }, (_, i) => (
        <i key={i} data-done={i < done} style={{ opacity: i < done ? 0.9 : 0.55, ...order(i) }} />
      ))}
    </div>
  );
}

/** A photograph, taken into the field's own colour. */
export function ArtImage({ src }: { src: string }) {
  const draw = useDrawOnce("image");
  return (
    <div className={cn("art art-image", draw && "art-draw")}>
      <img src={src} alt="" />
    </div>
  );
}
