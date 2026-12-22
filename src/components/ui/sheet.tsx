import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "../../lib/cn";
import { labels } from "../../labels";
import { DialogOverlay } from "./dialog";

/**
 * A sheet that comes up from the bottom on the phone, and is a centred dialog
 * from `sm` up. Radix underneath: focus is trapped, Escape and tapping outside
 * close it.
 *
 * Its parts are a column: header and footer stay, `SheetBody` is the only thing
 * that scrolls. On the phone the header follows the finger, and letting go past
 * the threshold closes it.
 */
const Sheet = DialogPrimitive.Root;
const SheetTrigger = DialogPrimitive.Trigger;
const SheetClose = DialogPrimitive.Close;

export interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  /** `auto`: as tall as its content. `full`: the whole screen on the phone. */
  size?: "auto" | "full";
  hideClose?: boolean;
}

/** Follows a finger that starts on `[data-grab]`. */
function useDragToClose(close: () => void) {
  const drag = React.useRef<{ y: number; time: number; moved: number } | null>(null);

  const end = (event: React.PointerEvent<HTMLElement>) => {
    const start = drag.current;
    if (!start) return;
    drag.current = null;
    const sheet = event.currentTarget;
    const speed = start.moved / Math.max(1, performance.now() - start.time);
    if (event.type === "pointerup" && (start.moved > 120 || (start.moved > 30 && speed > 0.6))) {
      close();
      return;
    }
    sheet.style.transition = "translate 0.32s var(--ease-out)";
    sheet.style.translate = "";
  };

  return {
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
      const target = event.target as HTMLElement;
      if (event.pointerType === "mouse" || window.innerWidth >= 640) return;
      if (!target.closest("[data-grab]") || target.closest("button, a, input, textarea, select")) return;
      drag.current = { y: event.clientY, time: performance.now(), moved: 0 };
      event.currentTarget.style.transition = "none";
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
      if (!drag.current) return;
      drag.current.moved = Math.max(0, event.clientY - drag.current.y);
      event.currentTarget.style.translate = `0 ${drag.current.moved}px`;
    },
    onPointerUp: end,
    onPointerCancel: end,
  };
}

const SheetContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  SheetContentProps
>(({ className, children, size = "auto", hideClose, onOpenAutoFocus, ...props }, ref) => {
  const closer = React.useRef<HTMLButtonElement>(null);
  const drag = useDragToClose(() => closer.current?.click());
  return (
    <DialogPrimitive.Portal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        // No automatic focus on the first field: on the phone it opened the sheet
        // with the keyboard on top. A field that wants it asks with `autoFocus`.
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          const content = event.currentTarget as HTMLElement | null;
          if (content && !content.contains(document.activeElement)) content.focus();
          onOpenAutoFocus?.(event);
        }}
        {...drag}
        className={cn(
          "ui-sheet fixed inset-x-0 bottom-0 z-50 flex flex-col gap-4 bg-popover px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-popover-foreground focus:outline-none",
          size === "full"
            ? "top-0 pt-[max(0.75rem,env(safe-area-inset-top))]"
            : "max-h-[92dvh] rounded-t-[1.75rem] pt-2.5",
          "sm:inset-auto sm:left-1/2 sm:top-1/2 sm:w-[calc(100vw-2rem)] sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl sm:p-6",
          size === "full" ? "sm:h-[min(42rem,88dvh)]" : "sm:max-h-[88dvh]",
          className,
        )}
        {...props}
      >
        {size === "auto" && (
          <div data-grab aria-hidden className="-mx-5 -mb-3 -mt-2.5 flex shrink-0 touch-none justify-center pb-3 pt-2.5 sm:hidden">
            <span className="h-[5px] w-10 rounded-full bg-foreground/20" />
          </div>
        )}
        {children}
        <DialogPrimitive.Close
          ref={closer}
          className={cn(
            "press absolute right-3.5 top-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-muted-foreground after:absolute after:-inset-1 after:content-[''] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            size === "full" && "top-[max(0.875rem,env(safe-area-inset-top))] sm:top-3.5",
            hideClose && "hidden",
          )}
        >
          <X className="h-4 w-4" />
          <span className="sr-only">{labels.close}</span>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
});
SheetContent.displayName = "SheetContent";

const SheetHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    data-grab
    className={cn("flex shrink-0 touch-none flex-col gap-1 pr-10 text-left sm:touch-auto", className)}
    {...props}
  />
);
SheetHeader.displayName = "SheetHeader";

/** The only part that scrolls. It reaches the edges of the sheet. */
const SheetBody = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "-mx-5 min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 sm:-mx-6 sm:px-6",
      className,
    )}
    {...props}
  />
);
SheetBody.displayName = "SheetBody";

const SheetFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex shrink-0 flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
    {...props}
  />
);
SheetFooter.displayName = "SheetFooter";

const SheetTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn("text-xl font-bold leading-tight tracking-tight", className)}
    {...props}
  />
));
SheetTitle.displayName = "SheetTitle";

const SheetDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-[0.9375rem] leading-snug text-muted-foreground", className)}
    {...props}
  />
));
SheetDescription.displayName = "SheetDescription";

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetBody,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
