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
var ReactMarkdown = require('react-markdown');
var remarkGfm = require('remark-gfm');
var reactDropzone = require('react-dropzone');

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
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-6",
        icon: "h-10 w-10",
        "icon-sm": "h-8 w-8"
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
  // Las flechitas de `type="number"` se esconden siempre: en un formulario real
  // nadie suma un precio de a uno, y en una tabla de veinte filas son veinte
  // pares de flechas tapando el valor. Se sigue escribiendo y validando como
  // número; lo único que se va es el spinner.
  "flex w-full rounded-md bg-transparent text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 file:border-0 file:bg-transparent file:text-sm file:font-medium [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
  {
    variants: {
      variant: {
        default: "border border-input bg-card",
        /**
         * Sin borde hasta que se lo apunta o se lo edita.
         *
         * Para tablas donde cada celda es editable: con el borde permanente,
         * veinte filas son doscientos rectángulos compitiendo por atención y no
         * se lee ninguna. El contenido queda al frente y el campo aparece
         * cuando hace falta.
         */
        ghost: "border border-transparent hover:border-input focus-visible:border-input",
        /**
         * Sin caja: ni borde, ni fondo, ni anillo de foco.
         *
         * Para un campo que **es** el contenido —el monto gigante de una
         * pantalla de alta, el nombre de una fila que se edita en el lugar—,
         * donde el rectángulo del campo compite con el dato en vez de ayudarlo.
         *
         * **Existe porque apagar el anillo a mano no funciona.** Escribir
         * `focus-visible:ring-0` parece obvio y deja un anillo igual: Tailwind
         * dibuja el anillo con `calc(ancho + offset)`, así que con el offset de
         * 2px de la base queda uno de 2px del color primario, y abajo el del
         * offset, del color del fondo. Dos sombras del mismo tamaño pisándose,
         * que en Safari se ve como un borde raro con las esquinas sucias. Hay
         * que apagar **las dos** (`ring-0` y `ring-offset-0`), y eso es lo que
         * hace esta variante.
         *
         * **No trae indicación de foco propia**: ese es el trato. Quien la usa
         * tiene que darla desde afuera —`focus-within:ring-2` en el contenedor,
         * o un `focus-visible:bg-*` en el campo—, o el teclado se queda sin
         * saber dónde está.
         */
        bare: "border-0 bg-transparent shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
      },
      inputSize: {
        default: "h-10 px-3 py-2",
        sm: "h-8 px-2 py-1 text-xs"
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
      "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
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
      "text-sm font-medium leading-none text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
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
        "flex h-10 w-full appearance-none rounded-md border border-input bg-background px-3 py-2 pr-9 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children
    }
  ),
  /* @__PURE__ */ jsxRuntime.jsx(lucideReact.ChevronDown, { className: "pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" })
] }));
Select.displayName = "Select";
var Switch = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  SwitchPrimitive__namespace.Root,
  {
    ref,
    className: cn(
      "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      className
    ),
    ...props,
    children: /* @__PURE__ */ jsxRuntime.jsx(
      SwitchPrimitive__namespace.Thumb,
      {
        className: cn(
          "pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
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
      "peer h-4 w-4 shrink-0 rounded-[4px] border border-input ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground",
      className
    ),
    ...props,
    children: /* @__PURE__ */ jsxRuntime.jsx(CheckboxPrimitive__namespace.Indicator, { className: "flex items-center justify-center text-current", children: props.checked === "indeterminate" ? /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Minus, { className: "h-3 w-3", strokeWidth: 3 }) : /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Check, { className: "h-3 w-3", strokeWidth: 3 }) })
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
          "rounded-2xl border bg-card text-card-foreground shadow-[0_2px_6px_hsl(var(--foreground)/0.04)]",
          interactive && "block cursor-pointer transition-colors hover:border-primary/40 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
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
    className: cn("flex flex-col space-y-1.5 p-6", className),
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
var CardContent = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx("div", { ref, className: cn("p-6 pt-0", className), ...props }));
CardContent.displayName = "CardContent";
var CardFooter = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  "div",
  {
    ref,
    className: cn("flex items-center p-6 pt-0", className),
    ...props
  }
));
CardFooter.displayName = "CardFooter";
var badgeVariants = classVarianceAuthority.cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-secondary text-secondary-foreground",
        primary: "border-transparent bg-primary/10 text-primary",
        success: "border-transparent bg-success/10 text-success",
        warning: "border-transparent bg-warning/10 text-warning",
        destructive: "border-transparent bg-destructive/10 text-destructive",
        outline: "text-muted-foreground"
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
          "h-1.5 w-full overflow-hidden rounded-full bg-secondary",
          className
        ),
        ...props,
        children: /* @__PURE__ */ jsxRuntime.jsx(
          "div",
          {
            className: cn(
              "h-full rounded-full transition-all",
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
function ToggleGroup({
  value,
  onChange,
  options,
  size = "default",
  block = false,
  className,
  label
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      role: "group",
      "aria-label": label,
      className: cn(
        "inline-flex items-center gap-1 rounded-lg bg-muted p-1",
        block && "flex w-full",
        className
      ),
      children: options.map((option) => {
        const selected = option.value === value;
        return /* @__PURE__ */ jsxRuntime.jsx(
          "button",
          {
            type: "button",
            title: option.title,
            "aria-label": option.title,
            "aria-pressed": selected,
            disabled: option.disabled,
            onClick: () => onChange(option.value),
            className: cn(
              "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
              size === "sm" ? "h-7 px-2 text-xs" : "h-8 px-3 text-sm",
              block && "flex-1",
              selected ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            ),
            children: option.label
          },
          option.value
        );
      })
    }
  );
}
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn("animate-pulse rounded-md bg-muted", className), ...props });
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
  filters: "Filtros",
  dropzone: "Arrastr\xE1 archivos ac\xE1, hac\xE9 clic o peg\xE1 con Ctrl+V",
  dropzoneActive: "Solt\xE1 los archivos\u2026",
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
      "fixed inset-0 z-50 bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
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
        "fixed left-1/2 top-1/2 z-50 grid max-h-[90dvh] w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 overflow-y-auto overscroll-contain border bg-background p-4 sm:p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-1/2 data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-1/2 rounded-lg",
        className
      ),
      ...props,
      children: [
        children,
        !hideClose && /* @__PURE__ */ jsxRuntime.jsxs(DialogPrimitive__namespace.Close, { className: "absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-md opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", children: [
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
    className: cn("flex flex-col space-y-1.5 pr-8 text-left", className),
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
      "text-lg font-semibold leading-none tracking-tight",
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
    className: cn("text-sm text-muted-foreground", className),
    ...props
  }
));
DialogDescription.displayName = "DialogDescription";
var Sheet = DialogPrimitive__namespace.Root;
var SheetTrigger = DialogPrimitive__namespace.Trigger;
var SheetClose = DialogPrimitive__namespace.Close;
var SheetContent = React12__namespace.forwardRef(
  ({ className, children, size = "auto", hideClose, onOpenAutoFocus, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsxs(DialogPrimitive__namespace.Portal, { children: [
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
          "fixed z-50 flex flex-col gap-4 bg-background shadow-lg duration-200 focus:outline-none",
          "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          // Teléfono: pegada abajo, sube desde abajo. El padding inferior
          // respeta la barra de inicio del iPhone.
          "inset-x-0 bottom-0 border-t px-4 pb-[max(1rem,env(safe-area-inset-bottom))]",
          "data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom",
          size === "full" ? "top-0 pt-[max(0.75rem,env(safe-area-inset-top))]" : "max-h-[92dvh] rounded-t-2xl pt-3",
          // Desde `sm`: el diálogo de siempre. El desplazamiento de centrado va
          // también en la animación: `animate-in` escribe el `transform` entero,
          // y sin esto la hoja entra media caja corrida (ver Traps).
          "sm:inset-auto sm:left-1/2 sm:top-1/2 sm:w-[calc(100vw-2rem)] sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-lg sm:border sm:p-6",
          size === "full" ? "sm:h-[min(40rem,85dvh)]" : "sm:max-h-[85dvh]",
          "sm:data-[state=open]:zoom-in-95 sm:data-[state=closed]:zoom-out-95",
          "sm:data-[state=open]:slide-in-from-left-1/2 sm:data-[state=open]:slide-in-from-top-1/2",
          "sm:data-[state=closed]:slide-out-to-left-1/2 sm:data-[state=closed]:slide-out-to-top-1/2",
          className
        ),
        ...props,
        children: [
          size === "auto" && /* @__PURE__ */ jsxRuntime.jsx(
            "div",
            {
              "aria-hidden": true,
              className: "mx-auto -mb-1 h-1.5 w-10 shrink-0 rounded-full bg-muted sm:hidden"
            }
          ),
          children,
          !hideClose && /* @__PURE__ */ jsxRuntime.jsxs(DialogPrimitive__namespace.Close, { className: "absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-md opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", children: [
            /* @__PURE__ */ jsxRuntime.jsx(lucideReact.X, { className: "h-4 w-4" }),
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "sr-only", children: labels.close })
          ] })
        ]
      }
    )
  ] })
);
SheetContent.displayName = "SheetContent";
var SheetHeader = ({
  className,
  ...props
}) => /* @__PURE__ */ jsxRuntime.jsx(
  "div",
  {
    className: cn("flex shrink-0 flex-col gap-1 pr-10 text-left", className),
    ...props
  }
);
SheetHeader.displayName = "SheetHeader";
var SheetBody = ({
  className,
  ...props
}) => /* @__PURE__ */ jsxRuntime.jsx(
  "div",
  {
    className: cn(
      "-mx-4 min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 sm:-mx-6 sm:px-6",
      className
    ),
    ...props
  }
);
SheetBody.displayName = "SheetBody";
var SheetFooter = ({
  className,
  ...props
}) => /* @__PURE__ */ jsxRuntime.jsx(
  "div",
  {
    className: cn(
      "flex shrink-0 flex-col-reverse gap-2 sm:flex-row sm:justify-end",
      className
    ),
    ...props
  }
);
SheetFooter.displayName = "SheetFooter";
var SheetTitle = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  DialogPrimitive__namespace.Title,
  {
    ref,
    className: cn("text-lg font-semibold leading-tight", className),
    ...props
  }
));
SheetTitle.displayName = "SheetTitle";
var SheetDescription = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  DialogPrimitive__namespace.Description,
  {
    ref,
    className: cn("text-sm text-muted-foreground", className),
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
      "z-50 min-w-[12rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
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
      "relative flex cursor-pointer select-none items-center gap-3 rounded-sm px-2 py-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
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
      "flex cursor-pointer select-none items-center gap-3 rounded-sm px-2 py-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground [&_svg]:size-4 [&_svg]:shrink-0",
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
      "z-50 min-w-[10rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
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
    className: cn("px-2 py-1.5 text-xs font-semibold text-muted-foreground", className),
    ...props
  }
));
DropdownMenuLabel.displayName = "DropdownMenuLabel";
var DropdownMenuSeparator = React12__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  DropdownMenuPrimitive__namespace.Separator,
  {
    ref,
    className: cn("-mx-1 my-1 h-px bg-border", className),
    ...props
  }
));
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";
function Toaster() {
  return /* @__PURE__ */ jsxRuntime.jsx(sonner.Toaster, { position: "top-center", theme: "system", richColors: true });
}
function AppBrand({ icon: Icon, title, className }) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "span",
    {
      className: cn("flex min-w-0 items-center gap-2 font-semibold", className),
      children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm", children: /* @__PURE__ */ jsxRuntime.jsx(Icon, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "truncate text-xl tracking-tight", children: title })
      ]
    }
  );
}
function AppShell({
  brand,
  nav,
  actions,
  masthead,
  children,
  className
}) {
  const headerRef = React12.useRef(null);
  React12.useEffect(() => {
    const icon = document.querySelector(
      'link[rel="apple-touch-icon"][data-light-icon][data-dark-icon]'
    );
    if (!icon) return;
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const updateIcon = () => {
      icon.href = scheme.matches ? icon.dataset.darkIcon : icon.dataset.lightIcon;
    };
    updateIcon();
    scheme.addEventListener("change", updateIcon);
    return () => scheme.removeEventListener("change", updateIcon);
  }, []);
  React12.useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const updateHeight = () => header.parentElement?.style.setProperty(
      "--app-header-height",
      `${header.getBoundingClientRect().height}px`
    );
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "app-canvas min-h-dvh bg-background", children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      "a",
      {
        href: "#main-content",
        className: "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground",
        children: labels.skipToContent
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      "header",
      {
        ref: headerRef,
        className: "app-header sticky top-0 z-30 border-b border-t-[3px] border-t-primary bg-card/95 backdrop-blur",
        children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "container flex min-h-16 flex-wrap items-center gap-x-4 gap-y-2 py-2", children: [
          /* @__PURE__ */ jsxRuntime.jsx("div", { className: "shell-brand order-1 mr-auto flex min-w-0 items-center", children: brand }),
          actions && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "shell-actions order-2 flex flex-wrap items-center justify-end gap-1 sm:order-3", children: actions }),
          nav && // El `-mx-4 px-4` es el padding del container: en el teléfono deja
          // que los links scrolleen de borde a borde en vez de cortarse
          // contra un margen.
          /* @__PURE__ */ jsxRuntime.jsx(
            "nav",
            {
              "aria-label": labels.mainNavigation,
              className: "no-scrollbar order-3 -mx-4 flex w-full items-center gap-1 overflow-x-auto overscroll-x-contain px-4 sm:order-2 sm:mx-0 sm:w-auto sm:px-0 [&>*]:shrink-0",
              children: nav
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsxs(
      "main",
      {
        id: "main-content",
        tabIndex: -1,
        className: cn(
          "container min-w-0 py-4 outline-none sm:py-8 md:py-10",
          className
        ),
        children: [
          masthead && /* @__PURE__ */ jsxRuntime.jsxs("section", { className: "workspace-cover", children: [
            /* @__PURE__ */ jsxRuntime.jsx("h1", { children: masthead.title }),
            /* @__PURE__ */ jsxRuntime.jsx("div", { "aria-hidden": "true", className: "cover-art", children: masthead.illustration })
          ] }),
          children
        ]
      }
    )
  ] });
}
var STORAGE_KEY = "pieve-theme";
function getInitialTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function useTheme() {
  const [theme, setTheme] = React12.useState(getInitialTheme);
  React12.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
    }
  }, [theme]);
  const toggle = React12.useCallback(() => {
    setTheme((t) => t === "dark" ? "light" : "dark");
  }, []);
  return { theme, setTheme, toggle };
}
function ThemeToggle({ label = labels.toggleTheme }) {
  const { theme, toggle } = useTheme();
  return /* @__PURE__ */ jsxRuntime.jsx(
    Button,
    {
      variant: "ghost",
      size: "icon",
      onClick: toggle,
      "aria-label": label,
      title: label,
      children: theme === "dark" ? /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Sun, { className: "h-5 w-5" }) : /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Moon, { className: "h-5 w-5" })
    }
  );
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
    saved: { icon: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Check, { className: "h-3.5 w-3.5" }), text: savedLabel },
    error: { icon: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.CircleAlert, { className: "h-3.5 w-3.5" }), text: errorLabel }
  }[status];
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "span",
    {
      role: "status",
      "aria-live": "polite",
      className: cn(
        "flex items-center gap-1.5 text-xs",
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
    /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
    /* @__PURE__ */ jsxRuntime.jsx(
      Input,
      {
        type: "search",
        value,
        onChange: (e) => onChange(e.target.value),
        placeholder,
        autoFocus,
        className: cn("pl-9", clearable && value && "pr-9")
      }
    ),
    clearable && value && /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        type: "button",
        onClick: () => onChange(""),
        "aria-label": clearLabel,
        title: clearLabel,
        className: "absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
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
    const current = value !== void 0 ? value : innerValue;
    const empty = current === "" || current === null || current === void 0;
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
            showClear && (small ? "pr-8" : "pr-9"),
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
            small ? "left-2 right-7 text-xs" : "left-3 right-9 text-sm"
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
        "flex flex-col items-center rounded-xl border bg-card px-6 py-10 text-center sm:py-14",
        className
      ),
      children: [
        Icon && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10", children: /* @__PURE__ */ jsxRuntime.jsx(Icon, { "aria-hidden": true, className: "h-6 w-6 text-primary" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-lg font-semibold tracking-tight", children: title }),
        description && /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-1 max-w-prose text-sm text-muted-foreground", children: description }),
        action && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mt-4", children: action })
      ]
    }
  );
}
function PageHeader({
  back,
  title,
  status,
  actions,
  className
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cn("flex flex-wrap items-center gap-x-3 gap-y-2", className), children: [
    back,
    (title || status) && /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-3", children: [
      title && /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "min-w-0 truncate text-xl sm:text-2xl font-semibold tracking-tight", children: title }),
      status
    ] }),
    actions && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-2", children: actions })
  ] });
}
function SkeletonList({ count = 3, className }) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: "space-y-3", "aria-hidden": true, children: Array.from({ length: count }, (_, index) => /* @__PURE__ */ jsxRuntime.jsx(Skeleton, { className: cn("h-16 w-full", className) }, index)) });
}
function Field({ label, htmlFor, children, className }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cn("min-w-0 space-y-1.5", className), children: [
    /* @__PURE__ */ jsxRuntime.jsx(Label, { className: "block", htmlFor, children: label }),
    children
  ] });
}
function FormActions({ children, className }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: cn(
        "sticky bottom-0 -mx-4 flex flex-wrap items-center gap-3 border-t bg-background/90 px-4 py-3 backdrop-blur",
        "sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0 sm:py-0",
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
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    /* @__PURE__ */ jsxRuntime.jsx("div", { "aria-hidden": true, className: "h-20" }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4", children: /* @__PURE__ */ jsxRuntime.jsxs(
      Card,
      {
        role: "status",
        className: cn(
          "pointer-events-auto flex max-w-full items-center gap-3 p-2 pl-3 shadow-lg",
          className
        ),
        children: [
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex min-w-0 flex-col leading-tight", children: [
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "truncate text-xs text-muted-foreground", children: label }),
            total != null && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "truncate font-bold tabular-nums", children: total })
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
    ) })
  ] });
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
  const hasBar = Boolean(panel || results || onClear);
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      className: cn(
        "space-y-3 rounded-xl border bg-card p-3 sm:p-4",
        className
      ),
      children: [
        (search || action) && /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex min-w-0 items-center gap-2 sm:gap-3", children: [
          search,
          action && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "shrink-0", children: action })
        ] }),
        children && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex flex-wrap items-center gap-2", children }),
        hasBar && /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          panel && /* @__PURE__ */ jsxRuntime.jsxs(
            Button,
            {
              variant: open ? "secondary" : "ghost",
              size: "sm",
              onClick: () => setOpen(!open),
              "aria-expanded": open,
              children: [
                /* @__PURE__ */ jsxRuntime.jsx(lucideReact.SlidersHorizontal, {}),
                filtersLabel,
                activeCount > 0 && /* @__PURE__ */ jsxRuntime.jsx(Badge, { variant: "primary", children: activeCount }),
                /* @__PURE__ */ jsxRuntime.jsx(
                  lucideReact.ChevronDown,
                  {
                    className: cn("transition-transform", open && "rotate-180")
                  }
                )
              ]
            }
          ),
          onClear && activeCount > 0 && /* @__PURE__ */ jsxRuntime.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: onClear,
              className: "text-muted-foreground",
              children: [
                /* @__PURE__ */ jsxRuntime.jsx(lucideReact.X, {}),
                clearLabel
              ]
            }
          ),
          results !== void 0 && results !== null && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "ml-auto text-sm tabular-nums text-muted-foreground", children: results })
        ] }),
        panel && open && // La grilla la pone la barra y no cada pantalla. Las cinco apps
        // escribían su propio `grid gap-3 sm:grid-cols-2` adentro del panel
        // —salvo la que puso tres columnas y la que no puso ninguna—, así que
        // el mismo panel tenía un ritmo distinto en cada una. Acá cada hijo es
        // una celda y el call site solo dice cuáles ocupan las dos.
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "grid gap-4 rounded-lg border bg-muted/40 p-3 sm:grid-cols-2", children: panel })
      ]
    }
  );
}
function FilterChip({
  selected,
  onClick,
  icon,
  children,
  title,
  className
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "button",
    {
      type: "button",
      onClick,
      "aria-pressed": selected,
      title,
      className: cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-3.5 [&_svg]:shrink-0",
        selected ? "border-primary bg-primary/10 font-medium text-primary" : "border-border bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground",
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
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      role: "group",
      "aria-label": label,
      className: cn(
        // Scrollea adentro suyo si no entra. Cuatro respuestas de nombre largo
        // se salen de un teléfono angosto, y una cápsula que se sale no se
        // puede alcanzar: la última opción queda cortada contra el borde y no
        // hay gesto que la traiga. Los chips ya son `shrink-0`, así que lo que
        // se mueve es la cápsula y no el texto de adentro.
        "inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-muted p-1",
        className
      ),
      children: options.map((option) => {
        const active = option.value === value;
        const Icon = option.icon;
        return /* @__PURE__ */ jsxRuntime.jsxs(
          "button",
          {
            type: "button",
            "aria-pressed": active,
            title: option.title,
            onClick: () => onChange(active ? null : option.value),
            className: cn(
              "inline-flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active ? cn(
                "bg-background shadow-sm",
                option.activeClassName ?? "text-foreground"
              ) : "text-muted-foreground hover:text-foreground"
            ),
            children: [
              Icon && /* @__PURE__ */ jsxRuntime.jsx(Icon, { className: "h-3.5 w-3.5" }),
              option.label
            ]
          },
          option.value
        );
      })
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
        className: "mt-1 text-xs font-medium text-primary hover:underline",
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
      className: className ?? "h-6 w-6",
      onClick: handleCopy,
      "aria-label": label,
      title: label,
      children: copied ? /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Check, { className: "h-3.5 w-3.5 text-primary" }) : /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Copy, { className: "h-3.5 w-3.5" })
    }
  );
}
function Markdown({ children, className }) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn("markdown", className), children: /* @__PURE__ */ jsxRuntime.jsx(ReactMarkdown__default.default, { remarkPlugins: [remarkGfm__default.default], children }) });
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
        className: "absolute z-40 mt-1 max-h-72 w-full overflow-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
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
                  "w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent",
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
        "cursor-pointer rounded-md border border-dashed text-muted-foreground transition-colors hover:bg-accent",
        // `h-10` y no padding: es la altura de un Button, y `sm` existe
        // justamente para ir en una fila junto a botones. Con `py-4` quedaba
        // ocho píxeles más alto y la fila se veía desalineada.
        small ? "flex h-10 flex-1 items-center justify-center gap-2 px-3 text-xs" : "px-6 py-6 text-center text-sm",
        isDragActive && "border-primary bg-accent",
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
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-3 rounded-md border bg-muted/40 p-3", children: [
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
          className: "h-20 w-20 rounded-md border object-cover"
        }
      );
    }
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-2 rounded-md border bg-muted/40 px-3 py-2 text-sm", children: [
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
            className: "block overflow-hidden rounded-md border focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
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
        /* @__PURE__ */ jsxRuntime.jsx(Dialog, { open: lightbox, onOpenChange: setLightbox, children: /* @__PURE__ */ jsxRuntime.jsx(DialogContent, { className: "max-w-4xl border-0 bg-transparent p-0 shadow-none", children: /* @__PURE__ */ jsxRuntime.jsx(
          "img",
          {
            src: url,
            alt: filename,
            className: "max-h-[85vh] w-full rounded-md object-contain"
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
            className: "h-[28rem] w-full rounded-md border"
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
      return /* @__PURE__ */ jsxRuntime.jsx("video", { controls: true, src: url, className: "max-h-80 w-full rounded-md border" });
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
          "flex items-center gap-2 rounded-md border bg-muted/40 px-3 py-2 text-sm text-muted-foreground",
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
          "flex items-center gap-2 rounded-md border bg-muted/40 px-3 py-2 text-sm hover:bg-accent",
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
          className: "aspect-video w-full rounded-md border",
          allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
          allowFullScreen: true
        }
      ),
      openButton
    ] });
  }
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cn(className), children: openButton });
}
function SectionHeading({
  icon,
  children,
  actions,
  className
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cn("flex flex-wrap items-center justify-between gap-2", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs("h3", { className: "flex items-center gap-2 text-base font-semibold text-foreground", children: [
      icon && /* @__PURE__ */ jsxRuntime.jsx("span", { "aria-hidden": true, children: icon }),
      children
    ] }),
    actions
  ] });
}
function MonthHeading({ children, className }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cn("flex items-center gap-3", className), children: [
    /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "text-sm font-semibold text-muted-foreground", children }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "h-px flex-1 bg-gradient-to-r from-primary/40 to-border" })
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
        className: "mx-auto max-w-md space-y-4 rounded-lg border p-6 text-center",
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "font-medium", children: labels.pageError }),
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
      className: "flex flex-wrap items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4",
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
exports.PageHeader = PageHeader;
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
exports.parseLocalDate = parseLocalDate;
exports.safeUrl = safeUrl;
exports.todayISO = todayISO;
exports.useAutosave = useAutosave;
exports.useClickOutside = useClickOutside;
exports.useDebounce = useDebounce;
exports.useTheme = useTheme;
exports.youtubeEmbedUrl = youtubeEmbedUrl;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map