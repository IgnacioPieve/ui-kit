'use strict';

var React12 = require('react');
var reactSlot = require('@radix-ui/react-slot');
var classVarianceAuthority = require('class-variance-authority');
var clsx = require('clsx');
var tailwindMerge = require('tailwind-merge');
var jsxRuntime = require('react/jsx-runtime');
var lucideReact = require('lucide-react');
var SwitchPrimitive = require('@radix-ui/react-switch');
var CheckboxPrimitive = require('@radix-ui/react-checkbox');
var DialogPrimitive = require('@radix-ui/react-dialog');
var DropdownMenuPrimitive = require('@radix-ui/react-dropdown-menu');
var sonner = require('sonner');
var reactDom = require('react-dom');
var ReactMarkdown = require('react-markdown');
var remarkGfm = require('remark-gfm');
var reactDropzone = require('react-dropzone');
var react = require('@formkit/auto-animate/react');

function _interopDefault (e) { return e && e.__esModule ? e : { default: e }; }

function _interopNamespace(e) {
  if (e && e.__esModule) return e;
  var n = Object.create(null);
  if (e) {
    Object.keys(e).forEach(function (k) {
      if (k !== 'default') {
        var d = Object.getOwnPropertyDescriptor(e, k);
        Object.defineProperty(n, k, d.get ? d : {
          enumerable: true,
          get: function () { return e[k]; }
        });
      }
    });
  }
  n.default = e;
  return Object.freeze(n);
}

var React12__namespace = /*#__PURE__*/_interopNamespace(React12);
var SwitchPrimitive__namespace = /*#__PURE__*/_interopNamespace(SwitchPrimitive);
var CheckboxPrimitive__namespace = /*#__PURE__*/_interopNamespace(CheckboxPrimitive);
var DialogPrimitive__namespace = /*#__PURE__*/_interopNamespace(DialogPrimitive);
var DropdownMenuPrimitive__namespace = /*#__PURE__*/_interopNamespace(DropdownMenuPrimitive);
var ReactMarkdown__default = /*#__PURE__*/_interopDefault(ReactMarkdown);
var remarkGfm__default = /*#__PURE__*/_interopDefault(remarkGfm);

// src/components/ui/button.tsx
function cn(...inputs) {
  return tailwindMerge.twMerge(clsx.clsx(inputs));
}
var buttonVariants = classVarianceAuthority.cva(
  "inline-flex items-center justify-center press gap-2 whitespace-nowrap rounded-[0.875rem] text-[0.9375rem] font-semibold tracking-[-0.01em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[1.125rem] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "ui-outline border border-input bg-transparent hover:bg-accent hover:text-accent-foreground",
        secondary: "ui-secondary bg-secondary text-secondary-foreground hover:bg-accent",
        ghost: "ui-ghost hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 rounded-xl px-3 text-sm",
        lg: "h-[3.25rem] rounded-2xl px-6 text-base",
        icon: "h-11 w-11",
        "icon-sm": "h-9 w-9 rounded-xl"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var Button = React12__namespace.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? reactSlot.Slot : "button";
    return /* @__PURE__ */ jsxRuntime.jsx(
      Comp,
      {
        className: cn(buttonVariants({ variant, size, className })),
        ref,
        ...props
      }
    );
  }
);
Button.displayName = "Button";
var inputVariants = classVarianceAuthority.cva(
  // No number spinners: nobody adds up a price one peso at a time.
  "flex w-full rounded-[0.875rem] bg-transparent text-[0.9375rem] transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-50 file:border-0 file:bg-transparent file:text-sm file:font-medium [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
  {
    variants: {
      variant: {
        default: "border border-input bg-background",
        /** No border until it is pointed at or edited: for editable tables. */
        ghost: "border border-transparent hover:border-input focus-visible:border-input",
        /** No box and no focus ring: for a field that **is** the content. Whoever
         * uses it owes the keyboard a focus mark (`focus-within:ring-2` outside). */
        bare: "border-0 bg-transparent shadow-none focus-visible:ring-0"
      },
      inputSize: {
        default: "h-11 px-3.5 py-2",
        sm: "h-9 rounded-xl px-2.5 py-1 text-sm"
      }
    },
    defaultVariants: { variant: "default", inputSize: "default" }
  }
);
var Input = React12__namespace.forwardRef(
  ({ className, variant, inputSize, type, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
    "input",
    {
      type,
      ref,
      className: cn(inputVariants({ variant, inputSize }), className),
      ...props
    }
  )
);
Input.displayName = "Input";
var Textarea = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  "textarea",
  {
    ref,
    className: cn(
      "flex min-h-[88px] w-full rounded-[0.875rem] border border-input bg-background px-3.5 py-2.5 text-[0.9375rem] leading-relaxed transition-[border-color,box-shadow] duration-150 placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-50",
      className
    ),
    ...props
  }
));
Textarea.displayName = "Textarea";
var Label = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  "label",
  {
    ref,
    className: cn(
      "text-sm font-semibold leading-none text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
      className
    ),
    ...props
  }
));
Label.displayName = "Label";
var Select = React12__namespace.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative", children: [
  /* @__PURE__ */ jsxRuntime.jsx(
    "select",
    {
      ref,
      className: cn(
        "flex h-11 w-full appearance-none truncate rounded-[0.875rem] border border-input bg-background px-3.5 py-2 pr-10 text-[0.9375rem] transition-[border-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children
    }
  ),
  /* @__PURE__ */ jsxRuntime.jsx(lucideReact.ChevronDown, { className: "pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" })
] }));
Select.displayName = "Select";
var Switch = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  SwitchPrimitive__namespace.Root,
  {
    ref,
    className: cn(
      "peer relative inline-flex h-[1.875rem] w-[3.125rem] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 after:absolute after:-inset-2 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      className
    ),
    ...props,
    children: /* @__PURE__ */ jsxRuntime.jsx(
      SwitchPrimitive__namespace.Thumb,
      {
        className: cn(
          "pointer-events-none block h-[1.625rem] w-[1.625rem] rounded-full bg-white shadow-[0_1px_4px_rgb(0_0_0/0.28)] transition-transform duration-500 ease-[var(--ease-spring)] data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
        )
      }
    )
  }
));
Switch.displayName = "Switch";
var Checkbox = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  CheckboxPrimitive__namespace.Root,
  {
    ref,
    className: cn(
      "peer press relative h-5 w-5 shrink-0 rounded-[7px] border-2 border-input ring-offset-background after:absolute after:-inset-2.5 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground",
      className
    ),
    ...props,
    children: /* @__PURE__ */ jsxRuntime.jsx(CheckboxPrimitive__namespace.Indicator, { className: "flex items-center justify-center text-current", children: props.checked === "indeterminate" ? /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Minus, { className: "h-3.5 w-3.5", strokeWidth: 3 }) : /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Check, { className: "ui-tick h-3.5 w-3.5", strokeWidth: 3.5 }) })
  }
));
Checkbox.displayName = "Checkbox";
var Card = React12__namespace.forwardRef(
  ({ className, interactive = false, asChild = false, ...props }, ref) => {
    const Comp = asChild ? reactSlot.Slot : "div";
    return /* @__PURE__ */ jsxRuntime.jsx(
      Comp,
      {
        ref,
        className: cn(
          "ui-card rounded-2xl bg-card text-card-foreground",
          interactive && "press block cursor-pointer hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring active:!scale-[0.99]",
          className
        ),
        ...props
      }
    );
  }
);
Card.displayName = "Card";
var CardHeader = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  "div",
  {
    ref,
    className: cn("flex flex-col space-y-1.5 p-5", className),
    ...props
  }
));
CardHeader.displayName = "CardHeader";
var CardTitle = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  "h3",
  {
    ref,
    className: cn("font-semibold leading-none tracking-tight", className),
    ...props
  }
));
CardTitle.displayName = "CardTitle";
var CardContent = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx("div", { ref, className: cn("p-5 pt-0", className), ...props }));
CardContent.displayName = "CardContent";
var CardFooter = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  "div",
  {
    ref,
    className: cn("flex items-center p-5 pt-0", className),
    ...props
  }
));
CardFooter.displayName = "CardFooter";
var badgeVariants = classVarianceAuthority.cva(
  "ui-badge inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-transparent bg-secondary text-secondary-foreground",
        primary: "border-transparent bg-primary/12 text-primary",
        success: "border-transparent bg-success/12 text-success",
        warning: "border-transparent bg-warning/15 text-warning",
        destructive: "border-transparent bg-destructive/10 text-destructive",
        outline: "border-input text-muted-foreground"
      }
    },
    defaultVariants: { variant: "default" }
  }
);
function Badge({ className, variant, ...props }) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn(badgeVariants({ variant }), className), ...props });
}
var Progress = React12__namespace.forwardRef(
  ({ value, max = 100, completeVariant = true, className, ...props }, ref) => {
    const percent = max > 0 ? Math.min(100, Math.max(0, value / max * 100)) : 0;
    const complete = completeVariant && max > 0 && value >= max;
    return /* @__PURE__ */ jsxRuntime.jsx(
      "div",
      {
        ref,
        role: "progressbar",
        "aria-valuenow": value,
        "aria-valuemin": 0,
        "aria-valuemax": max,
        className: cn(
          "h-1.5 w-full overflow-hidden rounded-full bg-foreground/10",
          className
        ),
        ...props,
        children: /* @__PURE__ */ jsxRuntime.jsx(
          "div",
          {
            className: cn(
              "h-full rounded-full transition-[width,background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
              complete ? "bg-success" : "bg-primary"
            ),
            style: { width: `${percent}%` }
          }
        )
      }
    );
  }
);
Progress.displayName = "Progress";
function useIndicator(active) {
  const container = React12.useRef(null);
  const indicator = React12.useRef(null);
  React12.useLayoutEffect(() => {
    const root = container.current;
    const pill = indicator.current;
    if (!root || !pill) return;
    let frame = 0;
    const place = () => {
      const target = root.querySelector('[data-active="true"]');
      if (!target) {
        pill.dataset.ready = "false";
        pill.dataset.animate = "false";
        return;
      }
      pill.style.width = `${target.offsetWidth}px`;
      pill.style.height = `${target.offsetHeight}px`;
      pill.style.transform = `translate(${target.offsetLeft}px, ${target.offsetTop}px)`;
      if (pill.dataset.ready !== "true") {
        pill.dataset.ready = "true";
        frame = requestAnimationFrame(() => pill.dataset.animate = "true");
      }
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(root);
    for (const child of root.children) if (child !== pill) observer.observe(child);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [active]);
  return { container, indicator };
}
function ToggleGroup({
  value,
  onChange,
  options,
  size = "default",
  block = false,
  className,
  label
}) {
  const { container, indicator } = useIndicator(value);
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      ref: container,
      role: "group",
      "aria-label": label,
      className: cn(
        "relative inline-flex items-center rounded-[0.875rem] bg-foreground/[0.06] p-1",
        block && "flex w-full",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { ref: indicator, "aria-hidden": true, className: "indicator ui-thumb" }),
        options.map((option) => {
          const selected = option.value === value;
          return /* @__PURE__ */ jsxRuntime.jsx(
            "button",
            {
              type: "button",
              title: option.title,
              "aria-label": option.title,
              "aria-pressed": selected,
              "data-active": selected,
              disabled: option.disabled,
              onClick: () => onChange(option.value),
              className: cn(
                "press relative z-[1] inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[0.6875rem] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[1.125rem] [&_svg]:shrink-0",
                size === "sm" ? "h-9 min-w-10 px-3 text-sm" : "h-10 min-w-11 px-4 text-[0.9375rem]",
                block && "flex-1",
                selected ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              ),
              children: option.label
            },
            option.value
          );
        })
      ]
    }
  );
}
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn("ui-skeleton rounded-2xl", className), ...props });
}
function Spinner({ className }) {
  return /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Loader2, { className: cn("h-5 w-5 animate-spin text-primary", className) });
}

// src/labels.ts
var labels = {
  skipToContent: "Ir al contenido",
  mainNavigation: "Navegaci\xF3n principal",
  pageError: "No se pudo mostrar esta pantalla",
  reload: "Volver a cargar",
  loadError: "No se pudieron cargar los datos",
  retry: "Reintentar",
  bold: "Negrita",
  bulletList: "Lista",
  cancel: "Cancelar",
  clear: "Limpiar",
  clearFilters: "Limpiar filtros",
  clearSelection: "Limpiar selecci\xF3n",
  close: "Cerrar",
  confirm: "Confirmar",
  copied: "Copiado",
  copy: "Copiar",
  copyError: "No se pudo copiar",
  /** Lo que dibuja `DateInput` cuando está vacío y la app no dijo otra cosa. */
  datePlaceholder: "dd/mm/aaaa",
  download: "Descargar",
  editNote: "Editar nota",
  filters: "Filtros",
  format: "Formato",
  dropzone: "Arrastr\xE1 archivos ac\xE1, hac\xE9 clic o peg\xE1 con Ctrl+V",
  dropzoneActive: "Solt\xE1 los archivos\u2026",
  italic: "It\xE1lica",
  link: "Link",
  linkHint: "Seleccion\xE1 el texto que va a llevar el link",
  openLink: "Abrir enlace",
  saveError: "No se pudo guardar",
  saved: "Guardado",
  saving: "Guardando\u2026",
  search: "Buscar\u2026",
  showLess: "Mostrar menos",
  showMore: "Mostrar m\xE1s",
  takePhoto: "Sacar foto",
  toggleTheme: "Cambiar tema"
};
var Dialog = DialogPrimitive__namespace.Root;
var DialogTrigger = DialogPrimitive__namespace.Trigger;
var DialogPortal = DialogPrimitive__namespace.Portal;
var DialogClose = DialogPrimitive__namespace.Close;
var DialogOverlay = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  DialogPrimitive__namespace.Overlay,
  {
    ref,
    className: cn(
      "ui-overlay fixed inset-0 z-50",
      className
    ),
    ...props
  }
));
DialogOverlay.displayName = "DialogOverlay";
var DialogContent = React12__namespace.forwardRef(({ className, children, hideClose, onOpenAutoFocus, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsxs(DialogPortal, { children: [
  /* @__PURE__ */ jsxRuntime.jsx(DialogOverlay, {}),
  /* @__PURE__ */ jsxRuntime.jsxs(
    DialogPrimitive__namespace.Content,
    {
      ref,
      onOpenAutoFocus: (event) => {
        event.preventDefault();
        const content = event.currentTarget;
        if (content && !content.contains(document.activeElement))
          content.focus();
        onOpenAutoFocus?.(event);
      },
      className: cn(
        "ui-dialog fixed left-1/2 top-1/2 z-50 grid max-h-[90dvh] w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-5 overflow-y-auto overscroll-contain rounded-2xl bg-popover p-5 text-popover-foreground shadow-[var(--lift)] focus:outline-none sm:p-6",
        className
      ),
      ...props,
      children: [
        children,
        !hideClose && /* @__PURE__ */ jsxRuntime.jsxs(DialogPrimitive__namespace.Close, { className: "press absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-muted-foreground after:absolute after:-inset-1 after:content-[''] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", children: [
          /* @__PURE__ */ jsxRuntime.jsx(lucideReact.X, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "sr-only", children: labels.close })
        ] })
      ]
    }
  )
] }));
DialogContent.displayName = "DialogContent";
var DialogHeader = ({
  className,
  ...props
}) => /* @__PURE__ */ jsxRuntime.jsx(
  "div",
  {
    className: cn("flex flex-col space-y-1.5 pr-10 text-left", className),
    ...props
  }
);
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({
  className,
  ...props
}) => /* @__PURE__ */ jsxRuntime.jsx(
  "div",
  {
    className: cn(
      "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
      className
    ),
    ...props
  }
);
DialogFooter.displayName = "DialogFooter";
var DialogTitle = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  DialogPrimitive__namespace.Title,
  {
    ref,
    className: cn(
      "text-xl font-bold leading-tight tracking-tight",
      className
    ),
    ...props
  }
));
DialogTitle.displayName = "DialogTitle";
var DialogDescription = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  DialogPrimitive__namespace.Description,
  {
    ref,
    className: cn("text-[0.9375rem] leading-snug text-muted-foreground", className),
    ...props
  }
));
DialogDescription.displayName = "DialogDescription";
var Sheet = DialogPrimitive__namespace.Root;
var SheetTrigger = DialogPrimitive__namespace.Trigger;
var SheetClose = DialogPrimitive__namespace.Close;
function useDragToClose(close) {
  const drag = React12__namespace.useRef(null);
  const end = (event) => {
    const start = drag.current;
    if (!start) return;
    drag.current = null;
    const sheet = event.currentTarget;
    const speed = start.moved / Math.max(1, performance.now() - start.time);
    if (event.type === "pointerup" && (start.moved > 120 || start.moved > 30 && speed > 0.6)) {
      close();
      return;
    }
    sheet.style.transition = "translate 0.32s var(--ease-out)";
    sheet.style.translate = "";
  };
  return {
    onPointerDown: (event) => {
      const target = event.target;
      if (event.pointerType === "mouse" || window.innerWidth >= 640) return;
      if (!target.closest("[data-grab]") || target.closest("button, a, input, textarea, select")) return;
      drag.current = { y: event.clientY, time: performance.now(), moved: 0 };
      event.currentTarget.style.transition = "none";
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerMove: (event) => {
      if (!drag.current) return;
      drag.current.moved = Math.max(0, event.clientY - drag.current.y);
      event.currentTarget.style.translate = `0 ${drag.current.moved}px`;
    },
    onPointerUp: end,
    onPointerCancel: end
  };
}
var SheetContent = React12__namespace.forwardRef(({ className, children, size = "auto", hideClose, onOpenAutoFocus, ...props }, ref) => {
  const closer = React12__namespace.useRef(null);
  const drag = useDragToClose(() => closer.current?.click());
  return /* @__PURE__ */ jsxRuntime.jsxs(DialogPrimitive__namespace.Portal, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(DialogOverlay, {}),
    /* @__PURE__ */ jsxRuntime.jsxs(
      DialogPrimitive__namespace.Content,
      {
        ref,
        onOpenAutoFocus: (event) => {
          event.preventDefault();
          const content = event.currentTarget;
          if (content && !content.contains(document.activeElement)) content.focus();
          onOpenAutoFocus?.(event);
        },
        ...drag,
        className: cn(
          "ui-sheet fixed inset-x-0 bottom-0 z-50 flex flex-col gap-4 bg-popover px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-popover-foreground focus:outline-none",
          size === "full" ? "top-0 pt-[max(0.75rem,env(safe-area-inset-top))]" : "max-h-[92dvh] rounded-t-[1.75rem] pt-2.5",
          "sm:inset-auto sm:left-1/2 sm:top-1/2 sm:w-[calc(100vw-2rem)] sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl sm:p-6",
          size === "full" ? "sm:h-[min(42rem,88dvh)]" : "sm:max-h-[88dvh]",
          className
        ),
        ...props,
        children: [
          size === "auto" && /* @__PURE__ */ jsxRuntime.jsx("div", { "data-grab": true, "aria-hidden": true, className: "-mx-5 -mb-3 -mt-2.5 flex shrink-0 touch-none justify-center pb-3 pt-2.5 sm:hidden", children: /* @__PURE__ */ jsxRuntime.jsx("span", { className: "h-[5px] w-10 rounded-full bg-foreground/20" }) }),
          children,
          /* @__PURE__ */ jsxRuntime.jsxs(
            DialogPrimitive__namespace.Close,
            {
              ref: closer,
              className: cn(
                "press absolute right-3.5 top-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-muted-foreground after:absolute after:-inset-1 after:content-[''] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                size === "full" && "top-[max(0.875rem,env(safe-area-inset-top))] sm:top-3.5",
                hideClose && "hidden"
              ),
              children: [
                /* @__PURE__ */ jsxRuntime.jsx(lucideReact.X, { className: "h-4 w-4" }),
                /* @__PURE__ */ jsxRuntime.jsx("span", { className: "sr-only", children: labels.close })
              ]
            }
          )
        ]
      }
    )
  ] });
});
SheetContent.displayName = "SheetContent";
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ jsxRuntime.jsx(
  "div",
  {
    "data-grab": true,
    className: cn("flex shrink-0 touch-none flex-col gap-1 pr-10 text-left sm:touch-auto", className),
    ...props
  }
);
SheetHeader.displayName = "SheetHeader";
var SheetBody = ({ className, ...props }) => /* @__PURE__ */ jsxRuntime.jsx(
  "div",
  {
    className: cn(
      "-mx-5 min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 sm:-mx-6 sm:px-6",
      className
    ),
    ...props
  }
);
SheetBody.displayName = "SheetBody";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ jsxRuntime.jsx(
  "div",
  {
    className: cn("flex shrink-0 flex-col-reverse gap-2 sm:flex-row sm:justify-end", className),
    ...props
  }
);
SheetFooter.displayName = "SheetFooter";
var SheetTitle = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  DialogPrimitive__namespace.Title,
  {
    ref,
    className: cn("text-xl font-bold leading-tight tracking-tight", className),
    ...props
  }
));
SheetTitle.displayName = "SheetTitle";
var SheetDescription = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  DialogPrimitive__namespace.Description,
  {
    ref,
    className: cn("text-[0.9375rem] leading-snug text-muted-foreground", className),
    ...props
  }
));
SheetDescription.displayName = "SheetDescription";
var DropdownMenu = DropdownMenuPrimitive__namespace.Root;
var DropdownMenuTrigger = DropdownMenuPrimitive__namespace.Trigger;
var DropdownMenuGroup = DropdownMenuPrimitive__namespace.Group;
var DropdownMenuSub = DropdownMenuPrimitive__namespace.Sub;
var DropdownMenuContent = React12__namespace.forwardRef(({ className, sideOffset = 6, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(DropdownMenuPrimitive__namespace.Portal, { children: /* @__PURE__ */ jsxRuntime.jsx(
  DropdownMenuPrimitive__namespace.Content,
  {
    ref,
    sideOffset,
    className: cn(
      "ui-menu z-50 min-w-[12rem] overflow-hidden rounded-[1.125rem] bg-popover p-1.5 text-popover-foreground",
      className
    ),
    ...props
  }
) }));
DropdownMenuContent.displayName = "DropdownMenuContent";
var DropdownMenuItem = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  DropdownMenuPrimitive__namespace.Item,
  {
    ref,
    className: cn(
      "relative flex cursor-pointer select-none items-center gap-3 rounded-xl px-3 py-2.5 text-[0.9375rem] outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
      className
    ),
    ...props
  }
));
DropdownMenuItem.displayName = "DropdownMenuItem";
var DropdownMenuSubTrigger = React12__namespace.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsxs(
  DropdownMenuPrimitive__namespace.SubTrigger,
  {
    ref,
    className: cn(
      "flex cursor-pointer select-none items-center gap-3 rounded-xl px-3 py-2.5 text-[0.9375rem] outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground [&_svg]:size-4 [&_svg]:shrink-0",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsxRuntime.jsx(lucideReact.ChevronRight, { className: "ml-auto h-4 w-4" })
    ]
  }
));
DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";
var DropdownMenuSubContent = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(DropdownMenuPrimitive__namespace.Portal, { children: /* @__PURE__ */ jsxRuntime.jsx(
  DropdownMenuPrimitive__namespace.SubContent,
  {
    ref,
    className: cn(
      "ui-menu z-50 min-w-[10rem] overflow-hidden rounded-[1.125rem] bg-popover p-1.5 text-popover-foreground",
      className
    ),
    ...props
  }
) }));
DropdownMenuSubContent.displayName = "DropdownMenuSubContent";
var DropdownMenuLabel = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  DropdownMenuPrimitive__namespace.Label,
  {
    ref,
    className: cn("px-3 py-1.5 text-xs font-semibold text-muted-foreground", className),
    ...props
  }
));
DropdownMenuLabel.displayName = "DropdownMenuLabel";
var DropdownMenuSeparator = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  DropdownMenuPrimitive__namespace.Separator,
  {
    ref,
    className: cn("mx-3 my-1.5 h-px bg-border", className),
    ...props
  }
));
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";
function Toaster() {
  return /* @__PURE__ */ jsxRuntime.jsx(sonner.Toaster, { position: "top-center", offset: "max(1rem, env(safe-area-inset-top))" });
}
function useMediaQuery(query) {
  const subscribe2 = React12.useCallback(
    (notify) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    [query]
  );
  return React12.useSyncExternalStore(
    subscribe2,
    () => window.matchMedia(query).matches,
    () => false
  );
}
var PHONE = "(max-width: 767px)";
var positions = /* @__PURE__ */ new Map();
var entryKey = () => window.history.state?.key ?? "first";
function useScrollMemory(pathname) {
  const entry = React12.useRef(entryKey());
  const path = React12.useRef(pathname);
  const frame = React12.useRef(0);
  React12.useEffect(() => {
    window.history.scrollRestoration = "manual";
    const remember = () => positions.set(entry.current, window.scrollY);
    window.addEventListener("scroll", remember, { passive: true });
    return () => {
      cancelAnimationFrame(frame.current);
      window.removeEventListener("scroll", remember);
    };
  }, []);
  React12.useLayoutEffect(() => {
    const key = entryKey();
    if (key === entry.current && pathname === path.current) return;
    entry.current = key;
    if (pathname === path.current) {
      positions.set(key, window.scrollY);
      return;
    }
    path.current = pathname;
    cancelAnimationFrame(frame.current);
    const target = positions.get(key) ?? 0;
    window.scrollTo(0, target);
    if (target === 0) return;
    const start = performance.now();
    const retry = () => {
      if (Math.abs(window.scrollY - target) < 2 || performance.now() - start > 700) return;
      window.scrollTo(0, target);
      frame.current = requestAnimationFrame(retry);
    };
    frame.current = requestAnimationFrame(retry);
  });
}
function withViewTransition(update, arrival) {
  const doc = document;
  if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update();
    return Promise.resolve();
  }
  return doc.startViewTransition(async () => {
    reactDom.flushSync(update);
    const limit = performance.now() + 350;
    while (arrival && !document.querySelector(arrival) && performance.now() < limit)
      await new Promise((resolve) => setTimeout(resolve, 16));
  }).finished.catch(() => void 0);
}

// src/hooks/useTheme.ts
var STORAGE_KEY = "pieve-theme";
var listeners = /* @__PURE__ */ new Set();
var current = null;
function initialTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
var getTheme = () => current ??= initialTheme();
function subscribe(listener) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}
function paintBrowserBar() {
  const meta = document.querySelector('meta[name="theme-color"]');
  const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!meta || !context) return;
  const field = getComputedStyle(document.documentElement).getPropertyValue("--field").trim();
  context.fillStyle = `oklch(${field})`;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
  meta.removeAttribute("media");
  meta.content = `rgb(${r}, ${g}, ${b})`;
}
function apply(theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.style.colorScheme = theme;
  paintBrowserBar();
}
function useTheme() {
  const theme = React12.useSyncExternalStore(subscribe, getTheme, () => "light");
  React12.useLayoutEffect(() => apply(theme), [theme]);
  const setTheme = React12.useCallback((next) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
    }
    void withViewTransition(() => {
      current = next;
      apply(next);
      for (const listener of listeners) listener();
    });
  }, []);
  const toggle = React12.useCallback(() => setTheme(getTheme() === "dark" ? "light" : "dark"), [setTheme]);
  return { theme, setTheme, toggle };
}
var ShellContext = React12.createContext(null);
var useShell = () => React12.useContext(ShellContext);
function useDetailScreen(active = true) {
  const setDetail = useShell()?.setDetail;
  React12.useLayoutEffect(() => {
    if (!active || !setDetail) return;
    setDetail(true);
    return () => setDetail(false);
  }, [active, setDetail]);
}
function AppBrand({ icon: Icon, title, className }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("span", { className: cn("brand", className), children: [
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "brand-mark", children: /* @__PURE__ */ jsxRuntime.jsx(Icon, {}) }),
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "brand-title", children: title })
  ] });
}
function activeSection(nav, pathname) {
  const inside = (path) => pathname === path || path !== "/" && pathname.startsWith(`${path}/`);
  return nav.filter(({ to, match = [] }) => [to, ...match].some(inside)).sort((a, b) => b.to.length - a.to.length)[0]?.to;
}
function AppShell({
  brand,
  nav = [],
  link: Link3 = "a",
  pathname,
  actions,
  children,
  className
}) {
  const phone = useMediaQuery(PHONE);
  const [cover, setCover] = React12.useState(null);
  const [barStart, setBarStart] = React12.useState(null);
  const [barEnd, setBarEnd] = React12.useState(null);
  const [barFigure, setBarFigure] = React12.useState(null);
  const [dockAction, setDockAction] = React12.useState(null);
  const [detail, setDetail] = React12.useState(false);
  const shell = React12.useRef(null);
  const bar = React12.useRef(null);
  useTheme();
  useScrollMemory(pathname);
  useInstallIcon();
  useCoverHeight(cover);
  const compact = useScrolledPast(cover);
  React12.useLayoutEffect(() => {
    const root = shell.current;
    if (!root) return;
    const update = () => root.style.setProperty(
      "--app-header-height",
      `${bar.current?.getBoundingClientRect().height ?? 0}px`
    );
    update();
    if (!bar.current) return;
    const observer = new ResizeObserver(update);
    observer.observe(bar.current);
    return () => observer.disconnect();
  }, [phone]);
  const slots = React12.useMemo(
    () => ({ phone, cover, barStart, barEnd, barFigure, dockAction, setDetail }),
    [phone, cover, barStart, barEnd, barFigure, dockAction]
  );
  const active = activeSection(nav, pathname ?? "/");
  const items = (itemClass) => nav.map(({ to, label, icon: Icon }) => /* @__PURE__ */ jsxRuntime.jsxs(
    Link3,
    {
      to,
      className: itemClass,
      "data-active": to === active,
      "aria-current": to === active ? "page" : void 0,
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(Icon, {}),
        /* @__PURE__ */ jsxRuntime.jsx("span", { children: label })
      ]
    },
    to
  ));
  return /* @__PURE__ */ jsxRuntime.jsx(ShellContext.Provider, { value: slots, children: /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      ref: shell,
      className: "app-shell",
      "data-phone": phone,
      "data-detail": detail,
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "a",
          {
            href: "#main-content",
            className: "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground",
            children: labels.skipToContent
          }
        ),
        !phone && /* @__PURE__ */ jsxRuntime.jsxs("aside", { className: "app-rail", children: [
          brand,
          nav.length > 0 && /* @__PURE__ */ jsxRuntime.jsx(SectionNav, { className: "app-rail-nav", active, children: items("app-rail-item") }),
          /* @__PURE__ */ jsxRuntime.jsx("div", { className: "app-float on-field", "data-compact": compact, "aria-hidden": true, children: /* @__PURE__ */ jsxRuntime.jsx("div", { ref: setBarFigure, className: "bar-figure" }) }),
          actions && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "app-rail-actions", children: actions })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "app-stage", children: [
          phone && /* @__PURE__ */ jsxRuntime.jsxs(
            "header",
            {
              ref: bar,
              className: "app-bar on-field",
              "data-detail": detail,
              "data-compact": compact,
              children: [
                /* @__PURE__ */ jsxRuntime.jsx("div", { ref: setBarStart, className: "contents" }),
                /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "app-bar-title", children: [
                  /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex min-w-0 items-center", children: !detail && brand }),
                  /* @__PURE__ */ jsxRuntime.jsx("div", { ref: setBarFigure, className: "bar-figure", "aria-hidden": true })
                ] }),
                /* @__PURE__ */ jsxRuntime.jsx("div", { ref: setBarEnd, className: "flex shrink-0 items-center" }),
                !detail && actions && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex shrink-0 items-center", children: actions })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx("div", { className: "app-cover-slot on-field", children: /* @__PURE__ */ jsxRuntime.jsx("div", { ref: setCover }) }),
          /* @__PURE__ */ jsxRuntime.jsx("main", { id: "main-content", tabIndex: -1, className: cn("app-sheet", className), children })
        ] }),
        phone && !detail && /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "app-dock", children: [
          nav.length > 0 && /* @__PURE__ */ jsxRuntime.jsx(SectionNav, { className: "app-dock-nav", active, children: items("app-dock-item") }),
          /* @__PURE__ */ jsxRuntime.jsx("div", { ref: setDockAction, className: "app-dock-action" })
        ] })
      ]
    }
  ) });
}
function SectionNav({
  className,
  active,
  children
}) {
  const { container, indicator } = useIndicator(active);
  return /* @__PURE__ */ jsxRuntime.jsxs("nav", { ref: container, "aria-label": labels.mainNavigation, className, children: [
    /* @__PURE__ */ jsxRuntime.jsx("span", { ref: indicator, "aria-hidden": true, className: "indicator" }),
    children
  ] });
}
function useCoverHeight(cover) {
  React12.useLayoutEffect(() => {
    const slot = cover?.parentElement;
    if (!cover || !slot) return;
    let first = true;
    const observer = new ResizeObserver(() => {
      if (first) slot.style.transition = "none";
      slot.style.height = `${cover.offsetHeight}px`;
      if (first && cover.offsetHeight > 0) {
        first = false;
        requestAnimationFrame(() => slot.style.transition = "");
      }
    });
    observer.observe(cover);
    return () => observer.disconnect();
  }, [cover]);
}
function useScrolledPast(cover) {
  const [past, setPast] = React12.useState(false);
  React12.useEffect(() => {
    if (!cover) return;
    const check = () => setPast(cover.offsetHeight > 0 && window.scrollY > cover.offsetHeight * 0.6);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [cover]);
  return past;
}
function useInstallIcon() {
  React12.useEffect(() => {
    const icon = document.querySelector(
      'link[rel="apple-touch-icon"][data-light-icon][data-dark-icon]'
    );
    if (!icon) return;
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => {
      icon.href = scheme.matches ? icon.dataset.darkIcon : icon.dataset.lightIcon;
    };
    update();
    scheme.addEventListener("change", update);
    return () => scheme.removeEventListener("change", update);
  }, []);
}
var PARTS = /^([^\d]*)([\d,.]*?)(\.\d{2})?$/;
function length(text) {
  const [, symbol = "", whole = text, cents = ""] = PARTS.exec(text.trim()) ?? [];
  return symbol.trim().length + whole.length + cents.length / 2;
}
function fit(length2) {
  const [size, width] = length2 <= 6 ? [60, "108%"] : length2 <= 9 ? [52, "102%"] : length2 <= 12 ? [42, "96%"] : [34, "90%"];
  return { "--fig": size, "--fig-wdth": width };
}
function Figure({ children, like, className }) {
  const [, symbol = "", whole = "", cents = ""] = PARTS.exec(children.trim()) ?? ["", "", children];
  const glyphs = [...whole];
  return /* @__PURE__ */ jsxRuntime.jsxs("span", { className: cn("figure", className), style: fit(like ? length(like) : length(children)), children: [
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "sr-only", children }),
    /* @__PURE__ */ jsxRuntime.jsxs("span", { "aria-hidden": true, className: "contents", children: [
      symbol.trim() && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "figure-symbol", children: symbol.trim() }),
      glyphs.map((glyph, index) => {
        const key = glyphs.length - index;
        return /\d/.test(glyph) ? /* @__PURE__ */ jsxRuntime.jsx(Digit, { value: Number(glyph) }, key) : /* @__PURE__ */ jsxRuntime.jsx("span", { children: glyph }, key);
      }),
      cents && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "figure-cents", children: cents })
    ] })
  ] });
}
function Digit({ value }) {
  return /* @__PURE__ */ jsxRuntime.jsx("span", { className: "digit", children: /* @__PURE__ */ jsxRuntime.jsx("span", { style: { transform: `translateY(${-value}em)` }, children: Array.from({ length: 10 }, (_, digit) => /* @__PURE__ */ jsxRuntime.jsx("span", { children: digit }, digit)) }) });
}
function Cover({
  title,
  label,
  value,
  detail,
  aside,
  art,
  pinned = false,
  children,
  className
}) {
  const shell = useShell();
  if (!shell?.cover) return null;
  const reminder = pinned && value !== void 0 ? /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "bar-pinned", children: [
    label && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "bar-pinned-label", children: label }),
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "tabular-nums", children: value })
  ] }) : shell.phone && title;
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    reactDom.createPortal(
      /* @__PURE__ */ jsxRuntime.jsxs("section", { className: cn("cover", className), "data-size": title ? "title" : void 0, children: [
        art && /* @__PURE__ */ jsxRuntime.jsx("div", { "aria-hidden": true, className: "cover-art", children: art }),
        children ?? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "cover-text", children: [
          title && /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "cover-title", children: title }),
          label && /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "cover-label", children: label }),
          value !== void 0 && /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntime.jsx(Figure, { children: value }) }),
          detail && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "cover-detail", children: detail })
        ] }),
        aside && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "cover-aside", children: aside })
      ] }),
      shell.cover
    ),
    reminder && shell.barFigure && reactDom.createPortal(reminder, shell.barFigure)
  ] });
}
function CoverStat({ label, value, hint }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "min-w-0", children: [
    /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-[13px] leading-5 text-white/85", children: label }),
    /* @__PURE__ */ jsxRuntime.jsx("p", { className: "truncate text-lg font-semibold tabular-nums leading-6 tracking-tight", children: value }),
    hint && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "text-[13px] leading-5 text-white/85", children: hint })
  ] });
}
var order = (index) => ({ "--i": index });
function useDrawOnce(name) {
  const [draw] = React12.useState(() => {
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
var share = (value, max) => max > 0 ? Math.max(0, value) / max : 0;
function ArtColumns({ data }) {
  const draw = useDrawOnce("columns");
  const max = Math.max(...data.map((d) => d.solid + (d.soft ?? 0)), 0);
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn("art art-columns", draw && "art-draw"), children: data.map((d, i) => /* @__PURE__ */ jsxRuntime.jsxs("span", { style: { height: "100%", ...order(i) }, children: [
    (d.soft ?? 0) > 0 && /* @__PURE__ */ jsxRuntime.jsx("i", { style: { height: `${share(d.soft, max) * 100}%`, opacity: 0.3 } }),
    /* @__PURE__ */ jsxRuntime.jsx("i", { style: { height: `${share(d.solid, max) * 100}%`, opacity: d.solid > 0 ? 0.92 : 0.25 } })
  ] }, i)) });
}
function ArtBarcode({ weights }) {
  const draw = useDrawOnce("barcode");
  const max = Math.max(...weights, 0);
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn("art art-barcode", draw && "art-draw"), children: weights.map((weight, i) => /* @__PURE__ */ jsxRuntime.jsx(
    "i",
    {
      style: {
        flexGrow: 1 + share(weight, max) * 7,
        opacity: 0.4 + share(weight, max) * 0.45,
        ...order(i)
      }
    },
    i
  )) });
}
function ArtDots({ points }) {
  const draw = useDrawOnce("dots");
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn("art art-dots", draw && "art-draw"), children: points.map(({ at, weight = 1 }, i) => {
    const size = 7 + Math.min(5, weight) * 5;
    return /* @__PURE__ */ jsxRuntime.jsx(
      "i",
      {
        style: {
          // Counted on what is left after the dot, so none crosses the edge.
          left: `calc((100% - ${size}px) * ${at})`,
          // Scattered, but always the same way: neighbours in time must not
          // sit on each other, and a dot must not move between visits.
          top: `calc((100% - ${size}px) * ${i * 41 % 100 / 100})`,
          width: size,
          height: size,
          opacity: 0.35 + at * 0.6,
          ...order(i)
        }
      },
      i
    );
  }) });
}
function ArtProfile({ values }) {
  const draw = useDrawOnce("profile");
  if (values.length < 3) return null;
  const min = Math.min(...values, 0);
  const span = Math.max(...values, 0) - min || 1;
  const path = (scale) => {
    const points = values.map(
      (value, i) => [i / (values.length - 1) * 100, 100 - (8 + (value - min) / span * 74) * scale]
    );
    const curve = points.slice(1).map(([x, y], i) => {
      const [px, py] = points[i];
      const middle = (px + x) / 2;
      return `C${middle} ${py} ${middle} ${y} ${x} ${y}`;
    }).join(" ");
    return `M0 100 L${points[0][0]} ${points[0][1]} ${curve} L100 100 Z`;
  };
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn("art art-profile", draw && "art-draw"), children: /* @__PURE__ */ jsxRuntime.jsxs("svg", { viewBox: "0 0 100 100", preserveAspectRatio: "none", children: [
    /* @__PURE__ */ jsxRuntime.jsx("path", { d: path(1), fill: "currentColor", opacity: 0.22 }),
    /* @__PURE__ */ jsxRuntime.jsx("path", { d: path(0.68), fill: "currentColor", opacity: 0.3 }),
    /* @__PURE__ */ jsxRuntime.jsx("path", { d: path(0.36), fill: "currentColor", opacity: 0.5 })
  ] }) });
}
function ArtTracks({ items }) {
  const draw = useDrawOnce("tracks");
  const max = Math.max(...items.map((d) => d.solid + d.soft), 0);
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn("art art-tracks", draw && "art-draw"), children: items.map((d, i) => /* @__PURE__ */ jsxRuntime.jsxs("span", { style: order(i), children: [
    d.soft > 0 && /* @__PURE__ */ jsxRuntime.jsx("i", { style: { width: `${share(d.soft, max) * 100}%`, opacity: 0.32 } }),
    d.solid > 0 && /* @__PURE__ */ jsxRuntime.jsx("i", { style: { width: `${share(d.solid, max) * 100}%`, opacity: 0.85 } })
  ] }, i)) });
}
function ArtRings({ done, total, limit = 18 }) {
  const draw = useDrawOnce("rings");
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn("art art-rings", draw && "art-draw"), "data-many": Math.min(total, limit) > 8, children: Array.from({ length: Math.min(total, limit) }, (_, i) => /* @__PURE__ */ jsxRuntime.jsx("i", { "data-done": i < done, style: { opacity: i < done ? 0.9 : 0.55, ...order(i) } }, i)) });
}
function ArtImage({ src }) {
  const draw = useDrawOnce("image");
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn("art art-image", draw && "art-draw"), children: /* @__PURE__ */ jsxRuntime.jsx("img", { src, alt: "" }) });
}
function PrimaryAction({ children }) {
  const shell = useShell();
  if (!shell?.phone) return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children });
  return shell.dockAction ? reactDom.createPortal(children, shell.dockAction) : null;
}
function ThemeToggle({ label = labels.toggleTheme }) {
  const { theme, toggle } = useTheme();
  const Icon = theme === "dark" ? lucideReact.Sun : lucideReact.Moon;
  return /* @__PURE__ */ jsxRuntime.jsx(Button, { variant: "ghost", size: "icon", onClick: toggle, "aria-label": label, title: label, children: /* @__PURE__ */ jsxRuntime.jsx(Icon, {}) });
}
function AutosaveIndicator({
  status,
  savingLabel = labels.saving,
  savedLabel = labels.saved,
  errorLabel = labels.saveError,
  className
}) {
  if (status === "idle") return null;
  const content = {
    saving: { icon: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Loader2, { className: "h-3.5 w-3.5 animate-spin" }), text: savingLabel },
    saved: { icon: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Check, { className: "ui-tick h-3.5 w-3.5", "data-on": "true", strokeWidth: 3 }), text: savedLabel },
    error: { icon: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.CircleAlert, { className: "h-3.5 w-3.5" }), text: errorLabel }
  }[status];
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "span",
    {
      role: "status",
      "aria-live": "polite",
      className: cn(
        "flex items-center gap-1.5 text-[13px] font-medium",
        status === "error" ? "text-destructive" : "text-muted-foreground",
        className
      ),
      children: [
        content.icon,
        content.text
      ]
    }
  );
}
function SearchInput({
  value,
  onChange,
  placeholder = labels.search,
  className,
  clearable = true,
  clearLabel = labels.clear,
  autoFocus
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cn("relative", className), children: [
    /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Search, { className: "pointer-events-none absolute left-4 top-1/2 h-[1.125rem] w-[1.125rem] -translate-y-1/2 text-muted-foreground" }),
    /* @__PURE__ */ jsxRuntime.jsx(
      Input,
      {
        type: "search",
        value,
        onChange: (e) => onChange(e.target.value),
        placeholder,
        autoFocus,
        className: cn("rounded-full border-transparent bg-foreground/[0.06] pl-11", clearable && value && "pr-11")
      }
    ),
    clearable && value && /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        type: "button",
        onClick: () => onChange(""),
        "aria-label": clearLabel,
        title: clearLabel,
        className: "absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.X, { className: "h-4 w-4" })
      }
    )
  ] });
}
var DateInput = React12__namespace.forwardRef(
  ({
    placeholder,
    className,
    inputClassName,
    value,
    defaultValue,
    onChange,
    clearable = true,
    clearLabel = labels.clear,
    inputSize,
    disabled,
    "aria-label": ariaLabel,
    ...props
  }, ref) => {
    const [innerValue, setInnerValue] = React12__namespace.useState(defaultValue ?? "");
    const current2 = value !== void 0 ? value : innerValue;
    const empty = current2 === "" || current2 === null || current2 === void 0;
    const placeholderText = placeholder ?? labels.datePlaceholder;
    const showClear = clearable && !empty && !disabled;
    const small = inputSize === "sm";
    const innerRef = React12__namespace.useRef(null);
    const setRefs = React12__namespace.useCallback(
      (node) => {
        innerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref)
          ref.current = node;
      },
      [ref]
    );
    function clear() {
      const node = innerRef.current;
      if (!node) return;
      const setValue = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value"
      )?.set;
      setValue?.call(node, "");
      node.dispatchEvent(new Event("input", { bubbles: true }));
    }
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cn("relative w-full", className), children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        Input,
        {
          ...props,
          ref: setRefs,
          type: "date",
          inputSize,
          disabled,
          value,
          defaultValue,
          "aria-label": ariaLabel ?? placeholder,
          onChange: (event) => {
            if (value === void 0) setInnerValue(event.target.value);
            onChange?.(event);
          },
          className: cn(
            "peer",
            // Mientras se tipea una fecha a mano el `value` sigue vacío hasta
            // que está completa, así que el color vuelve con el foco: si no,
            // se escribiría a ciegas.
            empty && "text-transparent focus:text-foreground",
            // Lugar para la X, solo cuando está.
            showClear && (small ? "pr-9" : "pr-11"),
            inputClassName
          )
        }
      ),
      empty && /* @__PURE__ */ jsxRuntime.jsx(
        "span",
        {
          className: cn(
            "field-placeholder pointer-events-none absolute inset-y-0 flex items-center truncate text-muted-foreground peer-focus:opacity-0",
            // Tiene que caer **exactamente** donde caería la fecha: un campo
            // `sm` es `text-xs px-2` y el default `text-sm px-3`. Con el
            // tamaño y el margen cableados, un campo `sm` mostraba el
            // placeholder dos píxeles más grande y cuatro más a la derecha
            // que el valor que reemplaza, así que al escribir la fecha el
            // texto saltaba y encogía.
            //
            // El borde derecho reserva el ícono de calendario que Chrome y
            // Firefox dibujan adentro del campo. Sin él un texto largo le
            // pasa por debajo —"Fecha de compra" terminaba pegado al
            // calendario— en vez de cortarse con puntos suspensivos.
            small ? "left-2.5 right-7 text-sm" : "left-3.5 right-9 text-[0.9375rem]"
          ),
          children: placeholderText
        }
      ),
      showClear && /* @__PURE__ */ jsxRuntime.jsx(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "icon-sm",
          "aria-label": clearLabel,
          title: clearLabel,
          onClick: clear,
          className: cn(
            "absolute top-1/2 -translate-y-1/2 text-muted-foreground",
            small ? "right-0.5 h-7 w-7" : "right-1"
          ),
          children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.X, {})
        }
      )
    ] });
  }
);
DateInput.displayName = "DateInput";
function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      className: cn(
        "ui-rise flex flex-col items-center px-6 py-14 text-center sm:py-20",
        className
      ),
      children: [
        Icon && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "mb-5 flex h-16 w-16 items-center justify-center rounded-[1.375rem] bg-primary/12", children: /* @__PURE__ */ jsxRuntime.jsx(Icon, { "aria-hidden": true, className: "h-7 w-7 text-primary" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-xl font-bold tracking-tight", children: title }),
        description && /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-1.5 max-w-[34ch] text-[0.9375rem] text-muted-foreground", children: description }),
        action && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mt-6", children: action })
      ]
    }
  );
}
function PageHeader({ back, title, status, actions, children, art, className }) {
  const shell = useShell();
  useDetailScreen();
  if (!shell?.cover) return null;
  const { phone } = shell;
  const hasText = Boolean(title || status || children);
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    phone && shell.barStart && back && reactDom.createPortal(back, shell.barStart),
    phone && shell.barEnd && actions && reactDom.createPortal(actions, shell.barEnd),
    phone && shell.barFigure && title && reactDom.createPortal(title, shell.barFigure),
    (hasText || !phone) && reactDom.createPortal(
      /* @__PURE__ */ jsxRuntime.jsxs("section", { className: cn("cover", className), "data-size": "title", children: [
        art && /* @__PURE__ */ jsxRuntime.jsx("div", { "aria-hidden": true, className: "cover-art", children: art }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "cover-text space-y-2", children: [
          !phone && (back || actions) && /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "cover-row -ml-3", children: [
            back,
            /* @__PURE__ */ jsxRuntime.jsx("div", { className: "cover-row ml-auto", children: actions })
          ] }),
          title && /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "cover-title", children: title }),
          status && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex min-h-5 items-center text-sm", children: status }),
          children
        ] })
      ] }),
      shell.cover
    )
  ] });
}
function SkeletonList({ count = 3, className }) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: "space-y-3", "aria-hidden": true, children: Array.from({ length: count }, (_, index) => /* @__PURE__ */ jsxRuntime.jsx(Skeleton, { className: cn("h-16 w-full", className) }, index)) });
}
function Field({ label, htmlFor, children, className }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cn("min-w-0 space-y-2", className), children: [
    /* @__PURE__ */ jsxRuntime.jsx(Label, { className: "block", htmlFor, children: label }),
    children
  ] });
}
function FormActions({ children, className }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      "data-bottom-bar": true,
      className: cn(
        "sticky bottom-0 z-20 -mx-4 flex flex-wrap items-center gap-3 bg-background/90 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl",
        "md:static md:mx-0 md:bg-transparent md:p-0 md:backdrop-blur-none",
        className
      ),
      children
    }
  );
}
function SelectionBar({
  count,
  label,
  total,
  children,
  onClear,
  clearLabel = labels.clearSelection,
  className
}) {
  if (count === 0) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      "data-bottom-bar": true,
      "data-selection": true,
      className: "ui-bar-in pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-4",
      children: /* @__PURE__ */ jsxRuntime.jsxs(
        "div",
        {
          role: "status",
          className: cn(
            "pointer-events-auto on-field flex max-w-full items-center gap-3 rounded-[1.5rem] bg-field p-2.5 pl-5 shadow-[0_16px_40px_-10px_oklch(var(--field)/0.7)]",
            className
          ),
          children: [
            /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex min-w-0 flex-col leading-tight", children: [
              /* @__PURE__ */ jsxRuntime.jsx("span", { className: "truncate text-xs text-muted-foreground", children: label }),
              total != null && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "truncate text-lg font-bold tabular-nums tracking-tight", children: total })
            ] }),
            children,
            /* @__PURE__ */ jsxRuntime.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon-sm",
                onClick: onClear,
                "aria-label": clearLabel,
                title: clearLabel,
                className: "shrink-0",
                children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.X, {})
              }
            )
          ]
        }
      )
    }
  );
}
function FilterToolbar({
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
  className
}) {
  const [open, setOpen] = React12.useState(defaultOpen);
  const clearable = Boolean(onClear) && activeCount > 0;
  const hasResults = results !== void 0 && results !== null;
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cn("filters", className), children: [
    (search || action || panel) && /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "filters-search", children: [
      search,
      panel && /* @__PURE__ */ jsxRuntime.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setOpen(!open),
          "aria-expanded": open,
          "aria-label": filtersLabel,
          title: filtersLabel,
          className: cn(
            "filters-toggle press relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            open || activeCount > 0 ? "bg-primary/12 text-primary" : "bg-foreground/[0.06] text-foreground hover:bg-foreground/10"
          ),
          children: [
            /* @__PURE__ */ jsxRuntime.jsx(lucideReact.SlidersHorizontal, { className: "h-[1.125rem] w-[1.125rem]" }),
            activeCount > 0 && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground", children: activeCount })
          ]
        }
      ),
      action && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "filters-action shrink-0", children: action })
    ] }),
    children && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex min-w-0 flex-wrap items-center gap-2", children }),
    panel && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "ui-reveal filters-panel", "data-open": open, children: /* @__PURE__ */ jsxRuntime.jsx("div", { children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "grid gap-5 pb-2 pt-1 sm:grid-cols-2", children: panel }) }) }),
    (clearable || hasResults) && /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex min-h-9 flex-wrap items-center justify-between gap-x-3", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm tabular-nums text-muted-foreground", children: results }),
      clearable && /* @__PURE__ */ jsxRuntime.jsxs(Button, { variant: "ghost", size: "sm", onClick: onClear, className: "-mr-3 text-primary", children: [
        /* @__PURE__ */ jsxRuntime.jsx(lucideReact.X, {}),
        clearLabel
      ] })
    ] })
  ] });
}
function FilterChip({ selected, onClick, icon, children, title, className }) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "button",
    {
      type: "button",
      onClick,
      "aria-pressed": selected,
      title,
      className: cn(
        "press inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4 [&_svg]:shrink-0",
        selected ? "bg-primary text-primary-foreground" : "bg-foreground/[0.06] text-foreground hover:bg-foreground/10",
        className
      ),
      children: [
        icon && /* @__PURE__ */ jsxRuntime.jsx("span", { "aria-hidden": true, children: icon }),
        children
      ]
    }
  );
}
function FilterChipGroup({
  label,
  options,
  value,
  onChange,
  className
}) {
  const { container, indicator } = useIndicator(value);
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      ref: container,
      role: "group",
      "aria-label": label,
      className: cn(
        "chip-group no-scrollbar relative inline-flex max-w-full items-center overflow-x-auto rounded-[0.875rem] bg-foreground/[0.06] p-1",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { ref: indicator, "aria-hidden": true, className: "indicator ui-thumb" }),
        options.map((option) => {
          const active = option.value === value;
          const Icon = option.icon;
          return /* @__PURE__ */ jsxRuntime.jsxs(
            "button",
            {
              type: "button",
              "aria-pressed": active,
              "data-active": active,
              title: option.title,
              onClick: () => onChange(active ? null : option.value),
              className: cn(
                "press relative z-[1] inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[0.6875rem] px-3.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                active ? option.activeClassName ?? "text-foreground" : "text-muted-foreground hover:text-foreground"
              ),
              children: [
                Icon && /* @__PURE__ */ jsxRuntime.jsx(Icon, { className: "h-4 w-4" }),
                option.label
              ]
            },
            option.value
          );
        })
      ]
    }
  );
}
function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = labels.confirm,
  cancelLabel = labels.cancel,
  variant = "destructive",
  loading = false,
  onConfirm
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntime.jsxs(DialogContent, { children: [
    /* @__PURE__ */ jsxRuntime.jsxs(DialogHeader, { children: [
      /* @__PURE__ */ jsxRuntime.jsx(DialogTitle, { children: title }),
      description && /* @__PURE__ */ jsxRuntime.jsx(DialogDescription, { children: description })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntime.jsx(Button, { variant: "outline", onClick: () => onOpenChange(false), children: cancelLabel }),
      /* @__PURE__ */ jsxRuntime.jsx(Button, { variant, onClick: onConfirm, disabled: loading, children: confirmLabel })
    ] })
  ] }) });
}
function Collapsible({
  children,
  collapsedHeight = 80,
  showMoreLabel = labels.showMore,
  showLessLabel = labels.showLess
}) {
  const ref = React12.useRef(null);
  const [expanded, setExpanded] = React12.useState(false);
  const [overflowing, setOverflowing] = React12.useState(false);
  React12.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setOverflowing(el.scrollHeight > collapsedHeight + 4);
    measure();
    const observer = new ResizeObserver(measure);
    for (const child of el.children) observer.observe(child);
    return () => observer.disconnect();
  }, [collapsedHeight]);
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        ref,
        className: "relative overflow-hidden",
        style: { maxHeight: expanded ? void 0 : collapsedHeight },
        children: [
          children,
          overflowing && !expanded && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-background to-transparent" })
        ]
      }
    ),
    overflowing && /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        type: "button",
        onClick: () => setExpanded((v) => !v),
        className: "press mt-1 rounded-md py-1 text-sm font-semibold text-primary",
        children: expanded ? showLessLabel : showMoreLabel
      }
    )
  ] });
}

// src/lib/browser.ts
function genId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
    }
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
function downloadJson(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json"
  });
  downloadBlob(blob, filename);
}
function filenameFromDisposition(disposition, fallback) {
  if (!disposition) return fallback;
  const match = disposition.match(/filename="?([^"]+)"?/);
  return match ? match[1] : fallback;
}
function CopyButton({
  value,
  label = labels.copy,
  successMessage = labels.copied,
  errorMessage = labels.copyError,
  className
}) {
  const [copied, setCopied] = React12.useState(false);
  const handleCopy = async () => {
    if (await copyToClipboard(value)) {
      setCopied(true);
      sonner.toast.success(successMessage);
      setTimeout(() => setCopied(false), 1500);
    } else {
      sonner.toast.error(errorMessage);
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsx(
    Button,
    {
      type: "button",
      variant: "ghost",
      size: "icon",
      className: cn("h-8 w-8 rounded-lg text-muted-foreground [&_svg]:size-4", className),
      onClick: handleCopy,
      "aria-label": label,
      title: label,
      children: copied ? /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Check, { className: "ui-tick text-success", "data-on": "true", strokeWidth: 3 }) : /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Copy, {})
    }
  );
}
function Markdown({ children, className }) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn("markdown", className), children: /* @__PURE__ */ jsxRuntime.jsx(
    ReactMarkdown__default.default,
    {
      remarkPlugins: [remarkGfm__default.default],
      components: {
        a: ({ node: _node, ...props }) => /* @__PURE__ */ jsxRuntime.jsx("a", { ...props, target: "_blank", rel: "noopener noreferrer" })
      },
      children
    }
  ) });
}

// src/lib/note.ts
var BULLET = /^(\s*)[-*+–•]\s+/;
var LIST_PREFIX = /^\s*(?:[-*+–•]|\d+[.)])\s+/;
var LOOSE_BULLET = /^(\s*)[–•]\s+(?=\S)/;
var FENCE = /^\s*(?:```|~~~)/;
var UNDERLINE = /^\s{0,3}(?:-+|=+)\s*$/;
function noteToMarkdown(note) {
  const lines = note.split(/\r?\n/);
  const out = [];
  let fenced = false;
  lines.forEach((line, i) => {
    if (FENCE.test(line)) fenced = !fenced;
    else if (!fenced) {
      const previous = lines[i - 1] ?? "";
      const loose = (other) => other !== void 0 && LOOSE_BULLET.test(other);
      if (loose(line) && (loose(lines[i - 1]) || loose(lines[i + 1]))) {
        line = line.replace(LOOSE_BULLET, "$1- ");
      }
      const afterList = LIST_PREFIX.test(previous) && !LIST_PREFIX.test(line) && /^\S/.test(line);
      if (previous.trim() && (afterList || UNDERLINE.test(line))) out.push("");
    }
    out.push(line);
  });
  return out.join("\n");
}
var STRIP = [
  [/(\*\*|__)(?=\S)(.+?)(?<=\S)\1/g, "$2"],
  [/~~(?=\S)(.+?)(?<=\S)~~/g, "$1"],
  [/(?<![\w*])\*(?=[^\s*])(.+?)(?<=[^\s*])\*(?![\w*])/g, "$1"],
  [/(?<!\w)_(?=\S)(.+?)(?<=\S)_(?!\w)/g, "$1"],
  [/`([^`]+)`/g, "$1"]
];
function notePreview(note) {
  const line = note.split(/\r?\n/).find((l) => l.trim()) ?? "";
  return line.trim().replace(/^(?:#{1,6}|>)\s+/, "").replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").split(/(https?:\/\/[^\s*]+)/).map(
    (part, i) => i % 2 ? part : STRIP.reduce((text, [mark, by]) => text.replace(mark, by), part)
  ).join("").replace(/(\*\*|__)(https?:\/\/[^\s*]+)\1/g, "$2");
}
function toggleMark(value, start, end, mark) {
  if (start === end) {
    while (start > 0 && /[\p{L}\p{N}]/u.test(value[start - 1])) start--;
    while (end < value.length && /[\p{L}\p{N}]/u.test(value[end])) end++;
  }
  while (end > start && /\s/.test(value[end - 1])) end--;
  while (start < end && /\s/.test(value[start])) start++;
  const size = mark.length;
  const selected = value.slice(start, end);
  if (value.slice(start - size, start) === mark && value.slice(end, end + size) === mark && start >= size) {
    return {
      from: start - size,
      to: end + size,
      text: selected,
      selectionStart: start - size,
      selectionEnd: end - size
    };
  }
  const marked = (body) => body.length > size * 2 && body.startsWith(mark) && body.endsWith(mark);
  const parts = selected.split("\n").map((line) => {
    const prefix = LIST_PREFIX.exec(line)?.[0] ?? /^\s*/.exec(line)[0];
    const rest = line.slice(prefix.length);
    const body = rest.trimEnd();
    return { prefix, body, tail: rest.slice(body.length) };
  });
  const filled = parts.filter((part) => part.body);
  const remove = filled.length > 0 && filled.every((part) => marked(part.body));
  const text = selected ? parts.map(({ prefix, body, tail }) => {
    if (!body) return prefix + tail;
    if (remove) return prefix + body.slice(size, -size) + tail;
    return prefix + (marked(body) ? body : mark + body + mark) + tail;
  }).join("\n") : mark + mark;
  const inner = !selected || parts.length === 1 && !remove && !parts[0].prefix;
  return {
    from: start,
    to: end,
    text,
    selectionStart: start + (inner ? size : 0),
    selectionEnd: start + text.length - (inner ? size : 0)
  };
}
function pastedUrl(text) {
  const url = text.trim();
  if (!/^(?:https?:\/\/|www\.)\S+$/i.test(url)) return null;
  return (/^www\./i.test(url) ? `https://${url}` : url).replace(/\(/g, "%28").replace(/\)/g, "%29").replace(/</g, "%3C").replace(/>/g, "%3E");
}
function linkText(value, start, end, url) {
  while (end > start && /\s/.test(value[end - 1])) end--;
  while (start < end && /\s/.test(value[start])) start++;
  let label = value.slice(start, end);
  if (!label || label.includes("\n") || pastedUrl(label)) return null;
  const whole = /^\[([^\]]+)\]\([^)\s]*\)$/.exec(label);
  const rest = /^\]\([^)\s]*\)/.exec(value.slice(end));
  if (whole) label = whole[1];
  else if (rest && value[start - 1] === "[") {
    start--;
    end += rest[0].length;
  } else label = label.replace(/[[\]]/g, "\\$&");
  const text = `[${label}](${url})`;
  const caret = start + text.length - (url ? 0 : 1);
  return { from: start, to: end, text, selectionStart: caret, selectionEnd: caret };
}
function toggleBullets(value, start, end) {
  const from = value.lastIndexOf("\n", start - 1) + 1;
  const next = value.indexOf("\n", end);
  const to = next === -1 ? value.length : next;
  const lines = value.slice(from, to).split("\n");
  const filled = lines.filter((line) => line.trim());
  const remove = filled.length > 0 && filled.every((line) => BULLET.test(line));
  const text = lines.map((line) => {
    if (remove) return line.replace(BULLET, "$1");
    if (BULLET.test(line) || !line.trim() && lines.length > 1) return line;
    return `- ${line}`;
  }).join("\n");
  const caret = from + text.length;
  return {
    from,
    to,
    text,
    selectionStart: start === end ? Math.max(from, caret - (to - end)) : from,
    selectionEnd: start === end ? Math.max(from, caret - (to - end)) : caret
  };
}
function continueList(value, caret) {
  const from = value.lastIndexOf("\n", caret - 1) + 1;
  const line = value.slice(from, caret);
  const match = /^(\s*)(?:([-*+–•])|(\d+)([.)]))\s+/.exec(line);
  if (!match) return null;
  if (line === match[0]) {
    return { from, to: caret, text: "", selectionStart: from, selectionEnd: from };
  }
  const [, indent, bullet, number, dot] = match;
  const text = `
${indent}${bullet ?? `${Number(number) + 1}${dot}`} `;
  const at = caret + text.length;
  return { from: caret, to: caret, text, selectionStart: at, selectionEnd: at };
}
function applyEdit(field, edit) {
  field.focus();
  field.setSelectionRange(edit.from, edit.to);
  const done = edit.text ? document.execCommand("insertText", false, edit.text) : document.execCommand("delete");
  if (!done) {
    field.setRangeText(edit.text, edit.from, edit.to, "end");
    field.dispatchEvent(new Event("input", { bubbles: true }));
  }
  field.setSelectionRange(edit.selectionStart, edit.selectionEnd);
}
function NoteField({
  value,
  onChange,
  onCommit,
  id,
  "aria-label": ariaLabel,
  placeholder,
  variant = "default",
  className
}) {
  const [editing, setEditing] = React12.useState(false);
  const [minHeight, setMinHeight] = React12.useState();
  const root = React12.useRef(null);
  const field = React12.useRef(null);
  const pressed = React12.useRef(false);
  const leaving = React12.useRef();
  React12.useEffect(() => {
    if (!editing) return;
    const down = () => {
      pressed.current = true;
    };
    const up = () => {
      pressed.current = false;
      leaving.current?.();
    };
    document.addEventListener("pointerdown", down, true);
    document.addEventListener("pointerup", up, true);
    document.addEventListener("pointercancel", up, true);
    return () => {
      document.removeEventListener("pointerdown", down, true);
      document.removeEventListener("pointerup", up, true);
      document.removeEventListener("pointercancel", up, true);
      pressed.current = false;
      leaving.current = void 0;
    };
  }, [editing]);
  const edit = () => {
    reactDom.flushSync(() => {
      setMinHeight(root.current?.offsetHeight);
      setEditing(true);
    });
    field.current?.focus();
    field.current?.setSelectionRange(value.length, value.length);
  };
  const openFromText = (event) => {
    if (event.target.closest("a, button")) return;
    if (window.getSelection()?.toString()) return;
    edit();
  };
  const leave = (event) => {
    if (root.current?.contains(event.relatedTarget)) return;
    if (document.activeElement === field.current) {
      onCommit?.();
      return;
    }
    onCommit?.();
    leaving.current = () => {
      leaving.current = void 0;
      setTimeout(() => {
        if (root.current?.contains(document.activeElement)) return;
        setEditing(false);
        setMinHeight(void 0);
      }, 50);
    };
    if (!pressed.current) leaving.current();
  };
  const format = (action) => {
    const el = field.current;
    if (el) applyEdit(el, action(el.value, el.selectionStart, el.selectionEnd));
  };
  const onPaste = (event) => {
    const el = event.currentTarget;
    const url = pastedUrl(event.clipboardData.getData("text/plain"));
    const edit2 = url && linkText(el.value, el.selectionStart, el.selectionEnd, url);
    if (!edit2) return;
    event.preventDefault();
    applyEdit(el, edit2);
  };
  const link = async () => {
    const el = field.current;
    if (!el) return;
    const { value: text, selectionStart: start, selectionEnd: end } = el;
    if (start === end) {
      sonner.toast(labels.linkHint);
      return;
    }
    const copied = await navigator.clipboard?.readText?.().catch(() => "");
    if (field.current !== el || el.value !== text) return;
    const edit2 = linkText(text, start, end, pastedUrl(copied ?? "") ?? "");
    if (edit2) applyEdit(el, edit2);
  };
  const onKeyDown = (event) => {
    if (event.nativeEvent.isComposing) return;
    const el = event.currentTarget;
    if ((event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey) {
      const mark = { b: "**", i: "_" }[event.key.toLowerCase()];
      if (!mark) return;
      event.preventDefault();
      format((text, start, end) => toggleMark(text, start, end, mark));
    } else if (event.key === "Enter" && !event.shiftKey && el.selectionStart === el.selectionEnd) {
      const next = continueList(el.value, el.selectionStart);
      if (!next) return;
      event.preventDefault();
      applyEdit(el, next);
    }
  };
  const bare = variant === "bare";
  if (!editing && value.trim()) {
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        ref: root,
        onClick: openFromText,
        className: cn(
          "note-field w-full cursor-text",
          bare ? "py-2.5" : "rounded-[0.875rem] border border-input bg-background px-3.5 py-2.5",
          className
        ),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            Button,
            {
              type: "button",
              id,
              variant: "ghost",
              size: "icon-sm",
              onClick: edit,
              "aria-label": labels.editNote,
              className: "float-right -mr-1.5 -mt-1.5 ml-1 text-muted-foreground",
              children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Pencil, { className: "size-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(Markdown, { children: noteToMarkdown(value) })
        ]
      }
    );
  }
  const tools = [
    { label: labels.bold, icon: lucideReact.Bold, run: () => format((t, s, e) => toggleMark(t, s, e, "**")) },
    { label: labels.italic, icon: lucideReact.Italic, run: () => format((t, s, e) => toggleMark(t, s, e, "_")) },
    { label: labels.bulletList, icon: lucideReact.List, run: () => format(toggleBullets) },
    { label: labels.link, icon: lucideReact.Link, run: link }
  ];
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ref: root, className: "note-field w-full", onBlur: leave, onFocus: () => setEditing(true), children: [
    editing && /* @__PURE__ */ jsxRuntime.jsx("div", { role: "toolbar", "aria-label": labels.format, className: "mb-1 flex gap-1", children: tools.map(({ label, icon: Icon, run }) => /* @__PURE__ */ jsxRuntime.jsx(
      Button,
      {
        type: "button",
        variant: "ghost",
        size: "icon-sm",
        "aria-label": label,
        title: label,
        className: "hover:bg-transparent active:bg-muted",
        onMouseDown: (event) => event.preventDefault(),
        onClick: run,
        children: /* @__PURE__ */ jsxRuntime.jsx(Icon, { className: "size-4" })
      },
      label
    )) }),
    /* @__PURE__ */ jsxRuntime.jsx(
      Textarea,
      {
        ref: field,
        id,
        value,
        onChange: (event) => onChange(event.target.value),
        onKeyDown,
        onPaste,
        placeholder,
        "aria-label": ariaLabel,
        rows: 2,
        style: { minHeight },
        className: cn(
          "note-input",
          bare && "min-h-0 resize-none rounded-none border-0 bg-transparent px-0 shadow-none focus-visible:ring-0",
          className
        )
      }
    )
  ] });
}
function useClickOutside(ref, handler, enabled = true) {
  React12.useEffect(() => {
    if (!enabled) return;
    function onMouseDown(event) {
      if (!ref.current?.contains(event.target)) handler();
    }
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [ref, handler, enabled]);
}
function Autocomplete({
  value,
  onChange,
  options,
  getKey = (o) => String(o),
  getLabel = (o) => String(o),
  renderOption,
  onSelect,
  serverFiltered = false,
  maxOptions = 8,
  placeholder,
  id,
  className,
  onEnter,
  onBlur
}) {
  const [open, setOpen] = React12.useState(false);
  const [highlight, setHighlight] = React12.useState(-1);
  const containerRef = React12.useRef(null);
  const listId = React12.useId();
  useClickOutside(containerRef, () => setOpen(false));
  const filtered = React12.useMemo(() => {
    if (serverFiltered) return options.slice(0, maxOptions);
    const term = value.trim().toLowerCase();
    return options.filter((option) => {
      const lower = getLabel(option).toLowerCase();
      return lower !== term && (term === "" || lower.includes(term));
    }).slice(0, maxOptions);
  }, [options, value, serverFiltered, maxOptions, getLabel]);
  const choose = (option) => {
    if (onSelect) onSelect(option);
    else onChange(getLabel(option));
    setOpen(false);
    setHighlight(-1);
  };
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ref: containerRef, className: cn("relative", className), children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      Input,
      {
        id,
        value,
        placeholder,
        autoComplete: "off",
        role: "combobox",
        "aria-autocomplete": "list",
        "aria-expanded": open && filtered.length > 0,
        "aria-controls": open && filtered.length > 0 ? listId : void 0,
        "aria-activedescendant": open && highlight >= 0 && highlight < filtered.length ? `${listId}-${highlight}` : void 0,
        onChange: (e) => {
          onChange(e.target.value);
          setOpen(true);
          setHighlight(-1);
        },
        onFocus: () => setOpen(true),
        onBlur: () => {
          setOpen(false);
          setHighlight(-1);
          onBlur?.();
        },
        onKeyDown: (e) => {
          if (e.nativeEvent.isComposing) return;
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            setHighlight((h) => Math.min(h + 1, filtered.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setHighlight((h) => Math.max(h - 1, 0));
          } else if (e.key === "Enter") {
            if (open && highlight >= 0 && filtered[highlight]) {
              e.preventDefault();
              choose(filtered[highlight]);
            } else if (onEnter) {
              e.preventDefault();
              onEnter();
            }
          } else if (e.key === "Escape") {
            setOpen(false);
          }
        }
      }
    ),
    open && filtered.length > 0 && /* @__PURE__ */ jsxRuntime.jsx(
      "ul",
      {
        id: listId,
        role: "listbox",
        className: "ui-rise absolute z-40 mt-2 max-h-72 w-full overflow-auto rounded-[1.125rem] bg-popover p-1.5 text-popover-foreground shadow-lift",
        children: filtered.map((option, i) => /* @__PURE__ */ jsxRuntime.jsx(
          "li",
          {
            role: "option",
            id: `${listId}-${i}`,
            "aria-selected": i === highlight,
            children: /* @__PURE__ */ jsxRuntime.jsx(
              "button",
              {
                type: "button",
                tabIndex: -1,
                className: cn(
                  "w-full rounded-xl px-3 py-2.5 text-left text-[0.9375rem] hover:bg-accent",
                  i === highlight && "bg-accent"
                ),
                onMouseEnter: () => setHighlight(i),
                onMouseDown: (e) => {
                  e.preventDefault();
                  choose(option);
                },
                children: renderOption ? renderOption(option) : getLabel(option)
              }
            )
          },
          getKey(option)
        ))
      }
    )
  ] });
}
function FileDropzone({
  onFiles,
  accept,
  multiple = false,
  disabled = false,
  size = "lg",
  active = false,
  label = labels.dropzone,
  activeLabel = labels.dropzoneActive,
  hint,
  className
}) {
  const [feedback, setFeedback] = React12.useState("");
  const onDrop = React12.useCallback(
    (accepted, rejected) => {
      setFeedback(rejected.map(({ file, errors }) => {
        const reason = errors.some((error) => error.code === "too-many-files") ? "eleg\xED un solo archivo" : "formato no admitido";
        return `${file.name}: ${reason}`;
      }).join(" \xB7 "));
      if (accepted.length) onFiles(accepted);
    },
    [onFiles]
  );
  const { getRootProps, getInputProps, isDragActive } = reactDropzone.useDropzone({
    onDrop,
    accept,
    multiple,
    disabled
  });
  const small = size === "sm";
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      ...getRootProps(),
      className: cn(
        "press cursor-pointer rounded-2xl border-2 border-dashed border-input text-muted-foreground hover:border-primary/60 hover:bg-primary/5",
        // `h-10` y no padding: es la altura de un Button, y `sm` existe
        // justamente para ir en una fila junto a botones. Con `py-4` quedaba
        // ocho píxeles más alto y la fila se veía desalineada.
        small ? "flex h-11 flex-1 items-center justify-center gap-2 px-3 text-xs" : "px-6 py-8 text-center text-sm",
        isDragActive && "scale-[1.01] border-primary bg-primary/10",
        active && "ring-1 ring-ring",
        disabled && "cursor-not-allowed opacity-50",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntime.jsx("input", { ...getInputProps() }),
        /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Upload, { className: cn("h-4 w-4", !small && "mx-auto mb-2 h-7 w-7") }),
        isDragActive ? /* @__PURE__ */ jsxRuntime.jsx("p", { className: cn(!small && "font-medium text-primary"), children: activeLabel }) : small ? label : /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "font-medium text-foreground", children: label }),
          hint && /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-0.5 text-xs", children: hint })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx("span", { role: "status", className: "text-destructive break-all", children: feedback })
      ]
    }
  );
}
function CameraButton({
  onCapture,
  facing = "environment",
  multiple = false,
  label = labels.takePhoto,
  ...buttonProps
}) {
  const inputRef = React12.useRef(null);
  function handleChange(event) {
    const files = Array.from(event.target.files ?? []);
    if (files.length) onCapture(files);
    event.target.value = "";
  }
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      Button,
      {
        type: "button",
        onClick: () => inputRef.current?.click(),
        ...buttonProps,
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Camera, {}),
          label
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      "input",
      {
        ref: inputRef,
        type: "file",
        accept: "image/*",
        capture: facing,
        multiple,
        onChange: handleChange,
        className: "hidden"
      }
    )
  ] });
}

// src/lib/files.ts
function fileKind(contentType) {
  if (!contentType) return "other";
  if (contentType.startsWith("image/")) return "image";
  if (contentType.startsWith("audio/")) return "audio";
  if (contentType.startsWith("video/")) return "video";
  if (contentType === "application/pdf") return "pdf";
  return "other";
}

// src/lib/format.ts
var MONEY_LOCALE = "en-US";
function formatAmount(value, maximumFractionDigits = 0) {
  return new Intl.NumberFormat(MONEY_LOCALE, {
    maximumFractionDigits,
    minimumFractionDigits: maximumFractionDigits
  }).format(value);
}
var SYMBOLS = {
  ARS: "$",
  USD: "US$",
  EUR: "\u20AC"
};
function formatCurrency(cents, currency) {
  const symbol = SYMBOLS[currency] ?? currency;
  return `${symbol} ${formatAmount(cents / 100, 2)}`;
}
function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let size = bytes / 1024;
  let i = 0;
  while (size >= 1024 && i < units.length - 1) {
    size /= 1024;
    i++;
  }
  return `${size.toFixed(size >= 10 || i === 0 ? 0 : 1)} ${units[i]}`;
}
function DownloadCard({
  url,
  filename,
  size,
  downloadLabel
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-3 rounded-2xl bg-card p-3", children: [
    /* @__PURE__ */ jsxRuntime.jsx(lucideReact.File, { className: "h-8 w-8 shrink-0 text-muted-foreground" }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ jsxRuntime.jsx("p", { className: "truncate text-sm font-medium", children: filename }),
      size !== void 0 && /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-xs text-muted-foreground", children: formatFileSize(size) })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx(Button, { asChild: true, variant: "outline", size: "sm", children: /* @__PURE__ */ jsxRuntime.jsxs("a", { href: url, download: filename, children: [
      /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Download, { className: "h-4 w-4" }),
      downloadLabel
    ] }) })
  ] });
}
function FilePreview({
  url,
  filename,
  contentType,
  size,
  compact,
  downloadLabel = labels.download
}) {
  const [lightbox, setLightbox] = React12.useState(false);
  const kind = fileKind(contentType);
  if (compact) {
    if (kind === "image") {
      return /* @__PURE__ */ jsxRuntime.jsx(
        "img",
        {
          src: url,
          alt: filename,
          className: "h-20 w-20 rounded-2xl object-cover"
        }
      );
    }
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-2 rounded-2xl bg-card px-3 py-2 text-sm", children: [
      kind === "pdf" ? /* @__PURE__ */ jsxRuntime.jsx(lucideReact.FileText, { className: "h-4 w-4 shrink-0 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntime.jsx(lucideReact.File, { className: "h-4 w-4 shrink-0 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "truncate", children: filename })
    ] });
  }
  switch (kind) {
    case "image":
      return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "button",
          {
            type: "button",
            onClick: () => setLightbox(true),
            className: "press block overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            children: /* @__PURE__ */ jsxRuntime.jsx(
              "img",
              {
                src: url,
                alt: filename,
                className: "max-h-80 w-auto object-contain"
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(Dialog, { open: lightbox, onOpenChange: setLightbox, children: /* @__PURE__ */ jsxRuntime.jsx(DialogContent, { className: "max-w-4xl bg-transparent p-0 shadow-none", children: /* @__PURE__ */ jsxRuntime.jsx(
          "img",
          {
            src: url,
            alt: filename,
            className: "max-h-[85dvh] w-full rounded-2xl object-contain"
          }
        ) }) })
      ] });
    case "pdf":
      return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "iframe",
          {
            src: url,
            title: filename,
            className: "h-[28rem] w-full rounded-2xl"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(Button, { asChild: true, variant: "outline", size: "sm", children: /* @__PURE__ */ jsxRuntime.jsxs("a", { href: url, target: "_blank", rel: "noreferrer", children: [
          /* @__PURE__ */ jsxRuntime.jsx(lucideReact.FileText, { className: "h-4 w-4" }),
          filename
        ] }) })
      ] });
    case "audio":
      return /* @__PURE__ */ jsxRuntime.jsx("audio", { controls: true, src: url, className: "w-full" });
    case "video":
      return /* @__PURE__ */ jsxRuntime.jsx("video", { controls: true, src: url, className: "max-h-80 w-full rounded-2xl" });
    default:
      return /* @__PURE__ */ jsxRuntime.jsx(
        DownloadCard,
        {
          url,
          filename,
          size,
          downloadLabel
        }
      );
  }
}

// src/lib/links.ts
var YOUTUBE_HOSTS = /* @__PURE__ */ new Set([
  "youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com"
]);
var YOUTUBE_PATHS = /* @__PURE__ */ new Set(["embed", "shorts", "live", "v"]);
function safeUrl(url) {
  let parsed;
  try {
    parsed = new URL(url.trim());
  } catch {
    return null;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
  return parsed.href;
}
function linkHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
function parseTimestamp(value) {
  if (!value) return null;
  if (/^\d+$/.test(value)) return Number(value);
  const match = value.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/i);
  if (!match || !match.slice(1).some(Boolean)) return null;
  const [h, m, s] = match.slice(1).map((part) => Number(part ?? 0) || 0);
  return h * 3600 + m * 60 + s;
}
function youtubeEmbedUrl(url) {
  const safe = safeUrl(url);
  if (!safe) return null;
  const parsed = new URL(safe);
  const host = parsed.hostname.replace(/^www\./, "");
  const segments = parsed.pathname.split("/").filter(Boolean);
  let id = null;
  if (host === "youtu.be") {
    id = segments[0] ?? null;
  } else if (YOUTUBE_HOSTS.has(host)) {
    if (segments[0] === "watch") id = parsed.searchParams.get("v");
    else if (YOUTUBE_PATHS.has(segments[0] ?? "")) id = segments[1] ?? null;
  }
  if (!id || !/^[\w-]+$/.test(id)) return null;
  const embed = new URL(`https://www.youtube-nocookie.com/embed/${id}`);
  const start = parseTimestamp(
    parsed.searchParams.get("t") ?? parsed.searchParams.get("start")
  );
  if (start) embed.searchParams.set("start", String(start));
  return embed.toString();
}
function linkKind(url) {
  return youtubeEmbedUrl(url) ? "youtube" : "other";
}
function LinkPreview({
  url,
  title,
  compact,
  openLabel = labels.openLink,
  className
}) {
  const href = safeUrl(url);
  const label = title || (href ? linkHost(href) : url);
  if (!href) {
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        className: cn(
          "flex items-center gap-2 rounded-xl bg-card px-3 py-2 text-sm text-muted-foreground",
          className
        ),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Link2, { className: "h-4 w-4 shrink-0" }),
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "truncate", children: url })
        ]
      }
    );
  }
  const openButton = /* @__PURE__ */ jsxRuntime.jsx(Button, { asChild: true, variant: "outline", size: "sm", children: /* @__PURE__ */ jsxRuntime.jsxs("a", { href, target: "_blank", rel: "noreferrer noopener", children: [
    /* @__PURE__ */ jsxRuntime.jsx(lucideReact.ExternalLink, { className: "h-4 w-4" }),
    compact || title ? label : openLabel
  ] }) });
  if (compact) {
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "a",
      {
        href,
        target: "_blank",
        rel: "noreferrer noopener",
        className: cn(
          "flex items-center gap-2 rounded-xl bg-card px-3 py-2 text-sm hover:bg-accent",
          className
        ),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Link2, { className: "h-4 w-4 shrink-0 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "truncate", children: label })
        ]
      }
    );
  }
  const embed = youtubeEmbedUrl(href);
  if (embed) {
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cn("space-y-2", className), children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        "iframe",
        {
          src: embed,
          title: label,
          className: "aspect-video w-full rounded-2xl",
          allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
          allowFullScreen: true
        }
      ),
      openButton
    ] });
  }
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn(className), children: openButton });
}
function SectionHeading({ icon, children, actions, className }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cn("flex min-h-9 flex-wrap items-center justify-between gap-2", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs("h2", { className: "flex items-center gap-2 text-[1.3125rem] font-bold leading-7 tracking-[-0.022em]", children: [
      icon && /* @__PURE__ */ jsxRuntime.jsx("span", { "aria-hidden": true, children: icon }),
      children
    ] }),
    actions
  ] });
}
function MonthHeading({ children, aside, className }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cn("sticky-heading flex items-baseline justify-between gap-3 pb-2 pt-3", className), children: [
    /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "text-[1.3125rem] font-bold leading-7 tracking-[-0.022em]", children }),
    aside && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm tabular-nums text-muted-foreground", children: aside })
  ] });
}
function InfiniteScrollTrigger({
  onLoadMore,
  enabled = true,
  loading = false
}) {
  const ref = React12.useRef(null);
  const loadMoreRef = React12.useRef(onLoadMore);
  loadMoreRef.current = onLoadMore;
  React12.useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || loading) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMoreRef.current();
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled, loading]);
  if (!enabled) return null;
  return /* @__PURE__ */ jsxRuntime.jsx("div", { ref, className: "flex items-center justify-center py-8", children: loading && /* @__PURE__ */ jsxRuntime.jsx(Spinner, {}) });
}
var ErrorBoundary = class extends React12.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error, info) {
    console.error(error, info.componentStack);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        role: "alert",
        className: "mx-auto max-w-md space-y-4 px-6 py-16 text-center",
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-xl font-bold tracking-tight", children: labels.pageError }),
          /* @__PURE__ */ jsxRuntime.jsx(Button, { onClick: () => window.location.reload(), children: labels.reload })
        ]
      }
    );
  }
};
function LoadError({ onRetry, retrying = false }) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      role: "alert",
      className: "flex flex-wrap items-center gap-3 ui-rise rounded-2xl bg-destructive/10 p-4",
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(lucideReact.AlertCircle, { "aria-hidden": true, className: "h-5 w-5 shrink-0 text-destructive" }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { className: "min-w-0 flex-1 text-sm", children: labels.loadError }),
        /* @__PURE__ */ jsxRuntime.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            disabled: retrying,
            onClick: () => void onRetry(),
            children: [
              /* @__PURE__ */ jsxRuntime.jsx(lucideReact.RotateCcw, {}),
              labels.retry
            ]
          }
        )
      ]
    }
  );
}
function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = React12.useState(value);
  React12.useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}
function useAutosave(save) {
  const [status, setStatus] = React12.useState("idle");
  const saveRef = React12.useRef(save);
  saveRef.current = save;
  const running = React12.useRef(null);
  const queued = React12.useRef(false);
  const failed = React12.useRef(false);
  const mounted = React12.useRef(true);
  React12.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const run = React12.useCallback(async () => {
    if (running.current) {
      queued.current = true;
      return running.current;
    }
    const exec = (async () => {
      do {
        queued.current = false;
        if (mounted.current) setStatus("saving");
        try {
          await saveRef.current();
          failed.current = false;
          if (mounted.current) setStatus("saved");
        } catch {
          failed.current = true;
          if (mounted.current) setStatus("error");
          queued.current = false;
          return;
        }
      } while (queued.current);
    })();
    running.current = exec;
    try {
      await exec;
    } finally {
      running.current = null;
    }
  }, []);
  const trigger = React12.useCallback(() => {
    void run();
  }, [run]);
  const flush = React12.useCallback(async () => {
    await running.current;
    return !failed.current;
  }, []);
  return { status, save: trigger, flush };
}
function useAutoList() {
  const [ref] = react.useAutoAnimate({
    duration: 260,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)"
  });
  return ref;
}

// src/lib/dates.ts
var LOCALE = "es-AR";
function parseLocalDate(iso) {
  const [y, m, d] = iso.split("T")[0].split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}
function formatDate(iso) {
  return parseLocalDate(iso).toLocaleDateString(LOCALE, {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}
function formatShortDate(iso) {
  return parseLocalDate(iso).toLocaleDateString(LOCALE, {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function formatDayMonth(iso) {
  return parseLocalDate(iso).toLocaleDateString(LOCALE, {
    day: "numeric",
    month: "long"
  });
}
function formatMonthYear(value) {
  const date = typeof value === "string" ? parseLocalDate(value) : value;
  const label = date.toLocaleDateString(LOCALE, {
    month: "long",
    year: "numeric"
  });
  return capitalize(label);
}
function todayISO() {
  const now = /* @__PURE__ */ new Date();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${m}-${d}`;
}
function capitalize(value) {
  if (!value) return "";
  return value.charAt(0).toUpperCase() + value.slice(1);
}
function groupByMonth(items, getDate) {
  const groups = /* @__PURE__ */ new Map();
  for (const item of items) {
    const iso = getDate(item);
    const date = iso ? parseLocalDate(iso) : /* @__PURE__ */ new Date();
    const first = new Date(date.getFullYear(), date.getMonth(), 1);
    const key = `${first.getFullYear()}-${String(first.getMonth() + 1).padStart(2, "0")}`;
    if (!groups.has(key)) groups.set(key, { date: first, items: [] });
    groups.get(key).items.push(item);
  }
  return [...groups.entries()].sort((a, b) => b[1].date.getTime() - a[1].date.getTime()).map(([key, group2]) => ({ key, label: formatMonthYear(group2.date), items: group2.items }));
}

// src/lib/logger.ts
var STYLES = {
  request: "color:#0284c7;font-weight:600",
  response: "color:#16a34a;font-weight:600",
  failure: "color:#dc2626;font-weight:600",
  event: "color:#9333ea;font-weight:600"
};
function group(kind, label, body) {
  console.groupCollapsed(`%c${label}`, STYLES[kind]);
  body();
  console.groupEnd();
}
var ms = (started) => `${(performance.now() - started).toFixed(0)}ms`;
var log = {
  request(method, path, payload) {
    group("request", `\u2192 ${method} ${path}`, () => {
      if (payload !== void 0) console.log("payload:", payload);
    });
  },
  response(method, path, started, data) {
    group("response", `\u2190 ${method} ${path} \xB7 ${ms(started)}`, () => {
      console.log("data:", data);
    });
  },
  failure(method, path, started, error) {
    group("failure", `\u2715 ${method} ${path} \xB7 ${ms(started)}`, () => {
      console.error(error);
    });
  },
  /** Un hecho de dominio digno de seguir, que no es una request. */
  event(scope, message, data) {
    group("event", `\u25CF ${scope} \xB7 ${message}`, () => {
      if (data !== void 0) console.log(data);
    });
  }
};

// src/lib/http.ts
var HttpError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = "HttpError";
  }
  status;
};
async function responseError(response) {
  let message = response.statusText || `HTTP ${response.status}`;
  try {
    const { detail } = await response.json();
    if (typeof detail === "string" && detail.trim()) {
      message = detail;
    } else if (Array.isArray(detail)) {
      const messages = detail.flatMap((item) => {
        if (!item || typeof item !== "object" || !("msg" in item)) return [];
        return typeof item.msg === "string" ? [item.msg] : [];
      });
      if (messages.length) message = messages.join("; ");
    }
  } catch {
  }
  return new HttpError(response.status, message);
}
function buildQuery(params = {}) {
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === void 0 || value === null || value === "") continue;
    if (Array.isArray(value)) {
      for (const item of value) qs.append(key, String(item));
    } else {
      qs.set(key, String(value));
    }
  }
  const str = qs.toString();
  return str ? `?${str}` : "";
}
function tracedPayload(init) {
  const body = init?.body;
  if (body === void 0 || body === null) return void 0;
  if (body instanceof FormData) {
    return Object.fromEntries(
      [...body.entries()].map(([key, value]) => [
        key,
        value instanceof File ? `File(${value.name}, ${value.size}b)` : value
      ])
    );
  }
  if (typeof body !== "string") return body;
  try {
    return JSON.parse(body);
  } catch {
    return body;
  }
}
function createHttpClient(baseUrl = "", { trace = false } = {}) {
  async function send(path, init) {
    const res = await fetch(`${baseUrl}${path}`, init);
    if (!res.ok) throw await responseError(res);
    if (res.status === 204) return void 0;
    return await res.json();
  }
  async function request(path, init) {
    if (!trace) return send(path, init);
    const method = init?.method ?? "GET";
    const started = performance.now();
    log.request(method, path, tracedPayload(init));
    try {
      const data = await send(path, init);
      log.response(method, path, started, data);
      return data;
    } catch (error) {
      log.failure(method, path, started, error);
      throw error;
    }
  }
  const json = (method, body) => ({
    method,
    headers: { "Content-Type": "application/json" },
    body: body === void 0 ? void 0 : JSON.stringify(body)
  });
  return {
    url: (path) => `${baseUrl}${path}`,
    request,
    get: (path, params) => request(`${path}${buildQuery(params)}`),
    post: (path, body) => request(path, json("POST", body)),
    patch: (path, body) => request(path, json("PATCH", body)),
    del: (path) => request(path, { method: "DELETE" }),
    postForm: (path, form) => request(path, { method: "POST", body: form }),
    patchForm: (path, form) => request(path, { method: "PATCH", body: form }),
    async download(path, fallbackName) {
      const started = performance.now();
      if (trace) log.request("GET", path);
      try {
        const res = await fetch(`${baseUrl}${path}`);
        if (!res.ok) throw await responseError(res);
        const filename = filenameFromDisposition(
          res.headers.get("content-disposition"),
          fallbackName
        );
        const blob = await res.blob();
        if (trace)
          log.response("GET", path, started, `${filename} (${blob.size}b)`);
        downloadBlob(blob, filename);
      } catch (error) {
        if (trace) log.failure("GET", path, started, error);
        throw error;
      }
    }
  };
}

Object.defineProperty(exports, "toast", {
  enumerable: true,
  get: function () { return sonner.toast; }
});
exports.AppBrand = AppBrand;
exports.AppShell = AppShell;
exports.ArtBarcode = ArtBarcode;
exports.ArtColumns = ArtColumns;
exports.ArtDots = ArtDots;
exports.ArtImage = ArtImage;
exports.ArtProfile = ArtProfile;
exports.ArtRings = ArtRings;
exports.ArtTracks = ArtTracks;
exports.Autocomplete = Autocomplete;
exports.AutosaveIndicator = AutosaveIndicator;
exports.Badge = Badge;
exports.Button = Button;
exports.CameraButton = CameraButton;
exports.Card = Card;
exports.CardContent = CardContent;
exports.CardFooter = CardFooter;
exports.CardHeader = CardHeader;
exports.CardTitle = CardTitle;
exports.Checkbox = Checkbox;
exports.Collapsible = Collapsible;
exports.ConfirmDialog = ConfirmDialog;
exports.CopyButton = CopyButton;
exports.Cover = Cover;
exports.CoverStat = CoverStat;
exports.DateInput = DateInput;
exports.Dialog = Dialog;
exports.DialogClose = DialogClose;
exports.DialogContent = DialogContent;
exports.DialogDescription = DialogDescription;
exports.DialogFooter = DialogFooter;
exports.DialogHeader = DialogHeader;
exports.DialogOverlay = DialogOverlay;
exports.DialogPortal = DialogPortal;
exports.DialogTitle = DialogTitle;
exports.DialogTrigger = DialogTrigger;
exports.DropdownMenu = DropdownMenu;
exports.DropdownMenuContent = DropdownMenuContent;
exports.DropdownMenuGroup = DropdownMenuGroup;
exports.DropdownMenuItem = DropdownMenuItem;
exports.DropdownMenuLabel = DropdownMenuLabel;
exports.DropdownMenuSeparator = DropdownMenuSeparator;
exports.DropdownMenuSub = DropdownMenuSub;
exports.DropdownMenuSubContent = DropdownMenuSubContent;
exports.DropdownMenuSubTrigger = DropdownMenuSubTrigger;
exports.DropdownMenuTrigger = DropdownMenuTrigger;
exports.EmptyState = EmptyState;
exports.ErrorBoundary = ErrorBoundary;
exports.Field = Field;
exports.Figure = Figure;
exports.FileDropzone = FileDropzone;
exports.FilePreview = FilePreview;
exports.FilterChip = FilterChip;
exports.FilterChipGroup = FilterChipGroup;
exports.FilterToolbar = FilterToolbar;
exports.FormActions = FormActions;
exports.HttpError = HttpError;
exports.InfiniteScrollTrigger = InfiniteScrollTrigger;
exports.Input = Input;
exports.LOCALE = LOCALE;
exports.Label = Label;
exports.LinkPreview = LinkPreview;
exports.LoadError = LoadError;
exports.MONEY_LOCALE = MONEY_LOCALE;
exports.Markdown = Markdown;
exports.MonthHeading = MonthHeading;
exports.NoteField = NoteField;
exports.PHONE = PHONE;
exports.PageHeader = PageHeader;
exports.PrimaryAction = PrimaryAction;
exports.Progress = Progress;
exports.SearchInput = SearchInput;
exports.SectionHeading = SectionHeading;
exports.Select = Select;
exports.SelectionBar = SelectionBar;
exports.Sheet = Sheet;
exports.SheetBody = SheetBody;
exports.SheetClose = SheetClose;
exports.SheetContent = SheetContent;
exports.SheetDescription = SheetDescription;
exports.SheetFooter = SheetFooter;
exports.SheetHeader = SheetHeader;
exports.SheetTitle = SheetTitle;
exports.SheetTrigger = SheetTrigger;
exports.Skeleton = Skeleton;
exports.SkeletonList = SkeletonList;
exports.Spinner = Spinner;
exports.Switch = Switch;
exports.Textarea = Textarea;
exports.ThemeToggle = ThemeToggle;
exports.Toaster = Toaster;
exports.ToggleGroup = ToggleGroup;
exports.badgeVariants = badgeVariants;
exports.buildQuery = buildQuery;
exports.buttonVariants = buttonVariants;
exports.capitalize = capitalize;
exports.cn = cn;
exports.copyToClipboard = copyToClipboard;
exports.createHttpClient = createHttpClient;
exports.downloadBlob = downloadBlob;
exports.downloadJson = downloadJson;
exports.fileKind = fileKind;
exports.filenameFromDisposition = filenameFromDisposition;
exports.formatAmount = formatAmount;
exports.formatCurrency = formatCurrency;
exports.formatDate = formatDate;
exports.formatDayMonth = formatDayMonth;
exports.formatFileSize = formatFileSize;
exports.formatMonthYear = formatMonthYear;
exports.formatShortDate = formatShortDate;
exports.genId = genId;
exports.groupByMonth = groupByMonth;
exports.inputVariants = inputVariants;
exports.labels = labels;
exports.linkHost = linkHost;
exports.linkKind = linkKind;
exports.log = log;
exports.notePreview = notePreview;
exports.noteToMarkdown = noteToMarkdown;
exports.parseLocalDate = parseLocalDate;
exports.safeUrl = safeUrl;
exports.todayISO = todayISO;
exports.useAutoList = useAutoList;
exports.useAutosave = useAutosave;
exports.useClickOutside = useClickOutside;
exports.useDebounce = useDebounce;
exports.useDetailScreen = useDetailScreen;
exports.useIndicator = useIndicator;
exports.useMediaQuery = useMediaQuery;
exports.useTheme = useTheme;
exports.withViewTransition = withViewTransition;
exports.youtubeEmbedUrl = youtubeEmbedUrl;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map