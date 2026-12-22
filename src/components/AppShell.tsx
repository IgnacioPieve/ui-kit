import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "../lib/cn";
import { labels } from "../labels";
import { PHONE, useMediaQuery } from "../hooks/useMediaQuery";
import { useIndicator } from "../hooks/useIndicator";
import { useScrollMemory } from "../hooks/useScrollMemory";
import { useTheme } from "../hooks/useTheme";
import { ShellContext } from "./shell-context";

export interface AppBrandProps {
  /** A lucide icon, or anything that accepts `className`. */
  icon: ComponentType<{ className?: string }>;
  title: string;
  className?: string;
}

export function AppBrand({ icon: Icon, title, className }: AppBrandProps) {
  return (
    <span className={cn("brand", className)}>
      <span className="brand-mark">
        <Icon />
      </span>
      <span className="brand-title">{title}</span>
    </span>
  );
}

export interface AppNavItem {
  to: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  /** Other paths that belong to this section, such as its detail screens. */
  match?: string[];
}

export interface AppShellProps {
  /** Usually an `<AppBrand />` wrapped in the app's own link. */
  brand: ReactNode;
  /** The sections: a floating dock on the phone, a rail or sidebar above it. */
  nav?: AppNavItem[];
  /** The router's `Link`. The kit has no router of its own. */
  link?: ElementType;
  /** The current path: chooses the active section and resets the scroll. */
  pathname?: string;
  /** Icon buttons (theme, backup…). */
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** The longest section that prefixes the path wins; `/` only matches itself. */
function activeSection(nav: AppNavItem[], pathname: string): string | undefined {
  const inside = (path: string) => pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));
  return nav
    .filter(({ to, match = [] }) => [to, ...match].some(inside))
    .sort((a, b) => b.to.length - a.to.length)[0]?.to;
}

export function AppShell({
  brand,
  nav = [],
  link: Link = "a",
  pathname,
  actions,
  children,
  className,
}: AppShellProps) {
  const phone = useMediaQuery(PHONE);
  const [cover, setCover] = useState<HTMLElement | null>(null);
  const [barStart, setBarStart] = useState<HTMLElement | null>(null);
  const [barEnd, setBarEnd] = useState<HTMLElement | null>(null);
  const [barFigure, setBarFigure] = useState<HTMLElement | null>(null);
  const [dockAction, setDockAction] = useState<HTMLElement | null>(null);
  const [detail, setDetail] = useState(false);
  const shell = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);

  useTheme();
  useScrollMemory(pathname);
  useInstallIcon();
  useCoverHeight(cover);
  const compact = useScrolledPast(cover);

  useLayoutEffect(() => {
    const root = shell.current;
    if (!root) return;
    const update = () =>
      root.style.setProperty(
        "--app-header-height",
        `${bar.current?.getBoundingClientRect().height ?? 0}px`,
      );
    update();
    if (!bar.current) return;
    const observer = new ResizeObserver(update);
    observer.observe(bar.current);
    return () => observer.disconnect();
  }, [phone]);

  const slots = useMemo(
    () => ({ phone, cover, barStart, barEnd, barFigure, dockAction, setDetail }),
    [phone, cover, barStart, barEnd, barFigure, dockAction],
  );

  const active = activeSection(nav, pathname ?? "/");
  const items = (itemClass: string) =>
    nav.map(({ to, label, icon: Icon }) => (
      <Link
        key={to}
        to={to}
        className={itemClass}
        data-active={to === active}
        aria-current={to === active ? "page" : undefined}
      >
        <Icon />
        <span>{label}</span>
      </Link>
    ));

  return (
    <ShellContext.Provider value={slots}>
      <div
        ref={shell}
        className="app-shell"
        data-phone={phone}
        data-detail={detail}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          {labels.skipToContent}
        </a>

        {!phone && (
          <aside className="app-rail">
            {brand}
            {nav.length > 0 && (
              <SectionNav className="app-rail-nav" active={active}>
                {items("app-rail-item")}
              </SectionNav>
            )}
            {actions && <div className="app-rail-actions">{actions}</div>}
          </aside>
        )}

        <div className="app-stage">
          {phone && (
            <header
              ref={bar}
              className="app-bar on-field"
              data-detail={detail}
              data-compact={compact}
            >
              <div ref={setBarStart} className="contents" />
              <div className="app-bar-title">
                <div className="flex min-w-0 items-center">{!detail && brand}</div>
                <div ref={setBarFigure} className="bar-figure" aria-hidden />
              </div>
              <div ref={setBarEnd} className="flex shrink-0 items-center" />
              {!detail && actions && <div className="flex shrink-0 items-center">{actions}</div>}
            </header>
          )}
          {!phone && (
            <div className="app-float on-field" data-compact={compact} aria-hidden>
              <div ref={setBarFigure} className="bar-figure" />
            </div>
          )}
          <div className="app-cover-slot on-field">
            <div ref={setCover} />
          </div>
          <main id="main-content" tabIndex={-1} className={cn("app-sheet", className)}>
            {children}
          </main>
        </div>

        {phone && !detail && (
          <div className="app-dock">
            {nav.length > 0 && (
              <SectionNav className="app-dock-nav" active={active}>
                {items("app-dock-item")}
              </SectionNav>
            )}
            <div ref={setDockAction} className="app-dock-action" />
          </div>
        )}
      </div>
    </ShellContext.Provider>
  );
}

function SectionNav({
  className,
  active,
  children,
}: {
  className: string;
  active?: string;
  children: ReactNode;
}) {
  const { container, indicator } = useIndicator<HTMLElement>(active);
  return (
    <nav ref={container} aria-label={labels.mainNavigation} className={className}>
      <span ref={indicator} aria-hidden className="indicator" />
      {children}
    </nav>
  );
}

/** The slot follows the height of whatever cover is in it, so changing screens
 * moves the sheet instead of making it jump. */
function useCoverHeight(cover: HTMLElement | null) {
  useLayoutEffect(() => {
    const slot = cover?.parentElement;
    if (!cover || !slot) return;
    let first = true;
    const observer = new ResizeObserver(() => {
      if (first) slot.style.transition = "none";
      slot.style.height = `${cover.offsetHeight}px`;
      if (first && cover.offsetHeight > 0) {
        first = false;
        requestAnimationFrame(() => (slot.style.transition = ""));
      }
    });
    observer.observe(cover);
    return () => observer.disconnect();
  }, [cover]);
}

function useScrolledPast(cover: HTMLElement | null): boolean {
  const [past, setPast] = useState(false);
  useEffect(() => {
    if (!cover) return;
    const check = () => setPast(cover.offsetHeight > 0 && window.scrollY > cover.offsetHeight * 0.6);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [cover]);
  return past;
}

/** Some iOS versions ignore `media` on touch-icon links when installing, so the
 * asset is chosen here. SpringBoard owns icons that are already installed. */
function useInstallIcon() {
  useEffect(() => {
    const icon = document.querySelector<HTMLLinkElement>(
      'link[rel="apple-touch-icon"][data-light-icon][data-dark-icon]',
    );
    if (!icon) return;
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => {
      icon.href = (scheme.matches ? icon.dataset.darkIcon : icon.dataset.lightIcon)!;
    };
    update();
    scheme.addEventListener("change", update);
    return () => scheme.removeEventListener("change", update);
  }, []);
}
