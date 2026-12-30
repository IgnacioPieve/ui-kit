import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React from 'react';
import { ComponentType, ReactNode, ElementType, Component, ErrorInfo, RefObject } from 'react';
import { VariantProps } from 'class-variance-authority';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { Accept } from 'react-dropzone';
import { ClassValue } from 'clsx';
export { toast } from 'sonner';

declare const buttonVariants: (props?: ({
    variant?: "default" | "ghost" | "destructive" | "outline" | "secondary" | "link" | null | undefined;
    size?: "default" | "sm" | "lg" | "icon" | "icon-sm" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}
declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;

declare const inputVariants: (props?: ({
    variant?: "default" | "ghost" | "bare" | null | undefined;
    inputSize?: "default" | "sm" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">, VariantProps<typeof inputVariants> {
}
declare const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>;

declare const Textarea: React.ForwardRefExoticComponent<React.TextareaHTMLAttributes<HTMLTextAreaElement> & React.RefAttributes<HTMLTextAreaElement>>;

declare const Label: React.ForwardRefExoticComponent<React.LabelHTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>>;

/**
 * `<select>` nativo con la estética del kit.
 *
 * Nativo a propósito: en mobile abre el picker del sistema, que para listas
 * cortas (categorías, monedas) es mejor que cualquier dropdown custom.
 */
declare const Select: React.ForwardRefExoticComponent<React.SelectHTMLAttributes<HTMLSelectElement> & React.RefAttributes<HTMLSelectElement>>;

declare const Switch: React.ForwardRefExoticComponent<Omit<SwitchPrimitive.SwitchProps & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;

/** Selection box. Supports `checked="indeterminate"` for a partial selection. */
declare const Checkbox: React.ForwardRefExoticComponent<Omit<CheckboxPrimitive.CheckboxProps & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    /** The whole surface opens something. */
    interactive?: boolean;
    /** Renders the child instead of a `<div>`, so a clickable card **is** its link:
     * it takes focus, opens in a new tab and says where it goes. */
    asChild?: boolean;
}
/**
 * A quiet surface, for the few things that need one: a chart, a picture, a form.
 * Lists do not. Inside `.record-list` a card is a plain row.
 */
declare const Card: React.ForwardRefExoticComponent<CardProps & React.RefAttributes<HTMLDivElement>>;
declare const CardHeader: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>>;
declare const CardTitle: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLHeadingElement> & React.RefAttributes<HTMLHeadingElement>>;
declare const CardContent: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>>;
declare const CardFooter: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>>;

declare const badgeVariants: (props?: ({
    variant?: "default" | "destructive" | "outline" | "primary" | "success" | "warning" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {
}
declare function Badge({ className, variant, ...props }: BadgeProps): React.JSX.Element;

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Cuánto se lleva hecho, en las mismas unidades que `max`. */
    value: number;
    /** El total. Con el default de 100, `value` es directamente un porcentaje. */
    max?: number;
    /** Al llegar al total la barra pasa a verde: "esto ya está". */
    completeVariant?: boolean;
}
/**
 * Barra de progreso.
 *
 * Toma `value` y `max` crudos en vez de un porcentaje ya calculado porque casi
 * siempre lo que hay a mano son dos enteros (12 de 19 capítulos), y hacer la
 * división afuera invita a dividir por cero cuando el total todavía es 0.
 */
declare const Progress: React.ForwardRefExoticComponent<ProgressProps & React.RefAttributes<HTMLDivElement>>;

interface ToggleGroupOption<T extends string> {
    value: T;
    /** What is seen: text, an icon, or both. */
    label: React.ReactNode;
    /** Accessible text when the label is only an icon. */
    title?: string;
    disabled?: boolean;
}
interface ToggleGroupProps<T extends string> {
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
declare function ToggleGroup<T extends string>({ value, onChange, options, size, block, className, label, }: ToggleGroupProps<T>): React.JSX.Element;

declare function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;

interface SpinnerProps {
    className?: string;
}
declare function Spinner({ className }: SpinnerProps): React.JSX.Element;

declare const Dialog: React.FC<DialogPrimitive.DialogProps>;
declare const DialogTrigger: React.ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & React.RefAttributes<HTMLButtonElement>>;
declare const DialogPortal: React.FC<DialogPrimitive.DialogPortalProps>;
declare const DialogClose: React.ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & React.RefAttributes<HTMLButtonElement>>;
declare const DialogOverlay: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogOverlayProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const DialogContent: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & {
    hideClose?: boolean;
} & React.RefAttributes<HTMLDivElement>>;
declare const DialogHeader: {
    ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
    displayName: string;
};
declare const DialogFooter: {
    ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
    displayName: string;
};
declare const DialogTitle: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogTitleProps & React.RefAttributes<HTMLHeadingElement>, "ref"> & React.RefAttributes<HTMLHeadingElement>>;
declare const DialogDescription: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogDescriptionProps & React.RefAttributes<HTMLParagraphElement>, "ref"> & React.RefAttributes<HTMLParagraphElement>>;

/**
 * A sheet that comes up from the bottom on the phone, and is a centred dialog
 * from `sm` up. Radix underneath: focus is trapped, Escape and tapping outside
 * close it.
 *
 * Its parts are a column: header and footer stay, `SheetBody` is the only thing
 * that scrolls. On the phone the header follows the finger, and letting go past
 * the threshold closes it.
 */
declare const Sheet: React.FC<DialogPrimitive.DialogProps>;
declare const SheetTrigger: React.ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & React.RefAttributes<HTMLButtonElement>>;
declare const SheetClose: React.ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & React.RefAttributes<HTMLButtonElement>>;
interface SheetContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
    /** `auto`: as tall as its content. `full`: the whole screen on the phone. */
    size?: "auto" | "full";
    hideClose?: boolean;
}
declare const SheetContent: React.ForwardRefExoticComponent<SheetContentProps & React.RefAttributes<HTMLDivElement>>;
declare const SheetHeader: {
    ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
    displayName: string;
};
/** The only part that scrolls. It reaches the edges of the sheet. */
declare const SheetBody: {
    ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
    displayName: string;
};
declare const SheetFooter: {
    ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
    displayName: string;
};
declare const SheetTitle: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogTitleProps & React.RefAttributes<HTMLHeadingElement>, "ref"> & React.RefAttributes<HTMLHeadingElement>>;
declare const SheetDescription: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogDescriptionProps & React.RefAttributes<HTMLParagraphElement>, "ref"> & React.RefAttributes<HTMLParagraphElement>>;

declare const DropdownMenu: React.FC<DropdownMenuPrimitive.DropdownMenuProps>;
declare const DropdownMenuTrigger: React.ForwardRefExoticComponent<DropdownMenuPrimitive.DropdownMenuTriggerProps & React.RefAttributes<HTMLButtonElement>>;
declare const DropdownMenuGroup: React.ForwardRefExoticComponent<DropdownMenuPrimitive.DropdownMenuGroupProps & React.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuSub: React.FC<DropdownMenuPrimitive.DropdownMenuSubProps>;
declare const DropdownMenuContent: React.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuItem: React.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuItemProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
/**
 * El disparador de un submenú: abre `DropdownMenuSubContent` al pasar el
 * mouse por encima, sin necesidad de click. Es lo que deja anidar una lista
 * de opciones ("aplicar esto") dentro de un ítem del menú.
 */
declare const DropdownMenuSubTrigger: React.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuSubTriggerProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuSubContent: React.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuSubContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuLabel: React.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuLabelProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuSeparator: React.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuSeparatorProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;

/** The app's toasts, mounted once at the root. Their skin is in `styles.css`. */
declare function Toaster(): React.JSX.Element;

interface AppBrandProps {
    /** A lucide icon, or anything that accepts `className`. */
    icon: ComponentType<{
        className?: string;
    }>;
    title: string;
    className?: string;
}
declare function AppBrand({ icon: Icon, title, className }: AppBrandProps): React.JSX.Element;
interface AppNavItem {
    to: string;
    label: string;
    icon: ComponentType<{
        className?: string;
    }>;
    /** Other paths that belong to this section, such as its detail screens. */
    match?: string[];
}
interface AppShellProps {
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
declare function AppShell({ brand, nav, link: Link, pathname, actions, children, className, }: AppShellProps): React.JSX.Element;

interface CoverProps {
    /** For a screen with no number of its own: its name, in a shorter cover. */
    title?: string;
    /** What the number is. Plain words, sentence case. */
    label?: ReactNode;
    /** The number, already formatted. It is drawn as a `Figure`. */
    value?: string;
    /** One line under it. */
    detail?: ReactNode;
    /** Secondary figures: under the number on the phone, at its right above it. */
    aside?: ReactNode;
    /** One of the `Art*` drawings, made from the screen's own data. */
    art?: ReactNode;
    /** Keep `label` and `value` in view once the cover scrolled away. Only for a
     * number that changes with what is done further down the page. */
    pinned?: boolean;
    /** Replaces the text block, for a cover that is itself a control. */
    children?: ReactNode;
    className?: string;
}
/**
 * The opening of a screen: a full field of the app's colour with the number you
 * came for, and a drawing made of your own data growing from the right edge.
 *
 * It renders into the shell, above the sheet, wherever it is written.
 */
declare function Cover({ title, label, value, detail, aside, art, pinned, children, className, }: CoverProps): React.JSX.Element | null;
interface CoverStatProps {
    label: ReactNode;
    value: ReactNode;
    hint?: ReactNode;
}
/** A secondary figure for the cover's `aside`. */
declare function CoverStat({ label, value, hint }: CoverStatProps): React.JSX.Element;

interface FigureProps {
    /** Already formatted: "$ 1,234.50", "48", "US$ 20.00". */
    children: string;
    /** Sizes this figure as if it were as long as another: figures shown side by
     * side share one size. */
    like?: string;
    className?: string;
}
/**
 * The number a screen is about.
 *
 * The symbol and the cents step back so the amount reads at a glance, and each
 * digit rolls to its new value **when the value changes** — never on load, and
 * never through made-up numbers in between.
 */
declare function Figure({ children, like, className }: FigureProps): React.JSX.Element;

interface ArtColumnsProps {
    /** `solid` is what stands out; `soft` completes the column. */
    data: {
        solid: number;
        soft?: number;
    }[];
}
/** A skyline: one column per month or per day. */
declare function ArtColumns({ data }: ArtColumnsProps): React.JSX.Element;
/** A barcode whose bars are the lines of a receipt. */
declare function ArtBarcode({ weights }: {
    weights: number[];
}): React.JSX.Element;
interface ArtDotsProps {
    /** `at` is 0 (oldest) to 1 (now); `weight` sizes the dot. */
    points: {
        at: number;
        weight?: number;
    }[];
}
/** A line of time with a dot for each thing that happened on it. */
declare function ArtDots({ points }: ArtDotsProps): React.JSX.Element;
/** A landscape: the running total, step by step. */
declare function ArtProfile({ values }: {
    values: number[];
}): React.JSX.Element | null;
/** A two-part bar per item, against the right margin. */
declare function ArtTracks({ items }: {
    items: {
        solid: number;
        soft: number;
    }[];
}): React.JSX.Element;
/** A circle per pending thing, filled once it is done. Beyond `limit` it stops
 * counting: a wall of circles says nothing. */
declare function ArtRings({ done, total, limit }: {
    done: number;
    total: number;
    limit?: number;
}): React.JSX.Element;
/** A photograph, taken into the field's own colour. */
declare function ArtImage({ src }: {
    src: string;
}): React.JSX.Element;

/**
 * The screen's main action. On the phone it leaves the page and docks at the
 * thumb; above it, it stays where it was written.
 *
 * Takes one `<Button>` (or `<Button asChild><Link/></Button>`) with an icon and
 * its text in a `<span>`: the dock hides the span and keeps it for a reader.
 */
declare function PrimaryAction({ children }: {
    children: ReactNode;
}): React.JSX.Element | null;

/** Marks the current screen as a detail for as long as the caller is mounted. */
declare function useDetailScreen(active?: boolean): void;

interface ThemeToggleProps {
    label?: string;
}
declare function ThemeToggle({ label }: ThemeToggleProps): React.JSX.Element;

type AutosaveStatus = "idle" | "saving" | "saved" | "error";
interface Autosave {
    status: AutosaveStatus;
    /** Dispara un guardado. Si ya hay uno en curso, encola exactamente uno más. */
    save: () => void;
    /** Waits for pending saves; false means the last save failed. */
    flush: () => Promise<boolean>;
}
declare function useAutosave(save: () => Promise<unknown>): Autosave;

interface AutosaveIndicatorProps {
    status: AutosaveStatus;
    savingLabel?: string;
    savedLabel?: string;
    errorLabel?: string;
    className?: string;
}
/**
 * Feedback silencioso del autoguardado.
 *
 * A propósito no usa toasts: guardar es constante y un toast por campo sería
 * ruido. Esto vive al lado del título y solo se nota si lo mirás — salvo el
 * error, que sí se pinta en rojo porque ahí hay algo que hacer.
 */
declare function AutosaveIndicator({ status, savingLabel, savedLabel, errorLabel, className, }: AutosaveIndicatorProps): React.JSX.Element | null;

interface SearchInputProps {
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
declare function SearchInput({ value, onChange, placeholder, className, clearable, clearLabel, autoFocus, }: SearchInputProps): React.JSX.Element;

interface DateInputProps extends Omit<InputProps, "type" | "className"> {
    /**
     * Texto visible mientras el campo está vacío. También es su `aria-label`.
     *
     * Sin él el campo igual dibuja algo —`dd/mm/aaaa`, el default del kit—, pero
     * eso es solo el formato: no dice cuál de los dos campos es "desde". Pasalo
     * siempre que el campo no traiga un `<Label>` pegado.
     */
    placeholder?: string;
    /** Clases del contenedor. El campo ocupa todo su ancho. */
    className?: string;
    /** Clases del `<input>` en sí, para lo que no sea ancho. */
    inputClassName?: string;
    /**
     * Muestra una X para vaciar el campo cuando tiene fecha.
     *
     * Prendida por defecto, igual que en `SearchInput`: la fecha nullable es el
     * caso normal —"desde/hasta" sin límite, "la vi y no me acuerdo cuándo"— y un
     * campo vacío se ve idéntico a antes, porque la X aparece recién cuando hay
     * algo que borrar. Para una fecha obligatoria, `clearable={false}`.
     */
    clearable?: boolean;
    clearLabel?: string;
}
/**
 * A date field that is visible while empty and can be emptied.
 *
 * iOS draws nothing inside an empty `input[type=date]`: no format, no
 * placeholder. The kit draws the text itself, over the field, and hides it on
 * focus. The clear button is the kit's too, because Android has none.
 * For a date that must exist, `clearable={false}`.
 */
declare const DateInput: React.ForwardRefExoticComponent<DateInputProps & React.RefAttributes<HTMLInputElement>>;

interface EmptyStateProps {
    icon?: ComponentType<{
        className?: string;
    }>;
    title: string;
    description?: string;
    /** Acción sugerida (normalmente un `<Button />`). */
    action?: ReactNode;
    className?: string;
}
/** An empty list, or a search with no results. */
declare function EmptyState({ icon: Icon, title, description, action, className, }: EmptyStateProps): React.JSX.Element;

interface PageHeaderProps {
    /** The app's own "back": a `<Button asChild variant="ghost"><Link/></Button>`,
     * or a button when it has to flush an autosave before leaving. */
    back?: ReactNode;
    /** The name of the screen. It wraps; it is never cut. */
    title?: ReactNode;
    /** What is happening to **this** page (autosave, a state). Not an action. */
    status?: ReactNode;
    /** Buttons. In the bar on the phone, at the right above it. */
    actions?: ReactNode;
    /** More about the thing, under the title. */
    children?: ReactNode;
    art?: ReactNode;
    className?: string;
}
/**
 * The opening of a detail screen: the same field as the cover, holding a name
 * instead of a number. On the phone "back" and the actions take over the bar,
 * and the dock leaves.
 */
declare function PageHeader({ back, title, status, actions, children, art, className }: PageHeaderProps): React.JSX.Element | null;

interface SkeletonListProps {
    /** Cuántas filas fantasma. Las que entren en una pantalla, no más. */
    count?: number;
    /** Clases de cada fila; sirve sobre todo para darle el alto de la de verdad. */
    className?: string;
}
/** The list while it loads: a few rows, as tall as the real ones will be. */
declare function SkeletonList({ count, className }: SkeletonListProps): React.JSX.Element;

interface FieldProps {
    label: string;
    /** Para que el `<label>` apunte al control cuando es uno solo. */
    htmlFor?: string;
    children: ReactNode;
    className?: string;
}
/**
 * A control with its title above it. The label is `block` so an inline child does
 * not end up beside it, and `min-w-0` lets the field narrow inside a grid.
 */
declare function Field({ label, htmlFor, children, className }: FieldProps): React.JSX.Element;

interface FormActionsProps {
    children: ReactNode;
    className?: string;
}
/**
 * The foot of an editor: pinned above the home indicator on the phone, one more
 * row on anything wider. The negative margin is exactly the sheet's padding.
 */
declare function FormActions({ children, className }: FormActionsProps): React.JSX.Element;

interface SelectionBarProps {
    /** Cuántas filas hay tildadas. En 0 la barra no existe. */
    count: number;
    /** El renglón chico: "3 facturas seleccionadas". Lo escribe la app. */
    label: ReactNode;
    /** El renglón grande: lo que suman. Ya formateado — el kit no sabe de plata. */
    total?: ReactNode;
    /** Acciones sobre lo tildado (normalmente un `<Button size="sm" />`). */
    children?: ReactNode;
    onClear: () => void;
    clearLabel?: string;
    className?: string;
}
/**
 * What is selected: how many rows, what they add up to and what can be done with
 * them. It takes the dock's place at the bottom edge while it is there, and
 * the shell leaves room at the end of the page so it never covers the last row.
 */
declare function SelectionBar({ count, label, total, children, onClear, clearLabel, className, }: SelectionBarProps): React.JSX.Element | null;

interface FilterToolbarProps {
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
declare function FilterToolbar({ search, action, children, panel, activeCount, onClear, results, defaultOpen, filtersLabel, clearLabel, className, }: FilterToolbarProps): React.JSX.Element;
interface FilterChipProps {
    selected: boolean;
    onClick: () => void;
    icon?: ReactNode;
    children: ReactNode;
    title?: string;
    className?: string;
}
/** An independent yes or no. For exclusive answers, `FilterChipGroup`. */
declare function FilterChip({ selected, onClick, icon, children, title, className }: FilterChipProps): React.JSX.Element;
interface FilterChipOption<T extends string> {
    value: T;
    label: ReactNode;
    icon?: ComponentType<{
        className?: string;
    }>;
    /** The colour of the text while chosen. */
    activeClassName?: string;
    title?: string;
}
interface FilterChipGroupProps<T extends string> {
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
declare function FilterChipGroup<T extends string>({ label, options, value, onChange, className, }: FilterChipGroupProps<T>): React.JSX.Element;

interface ConfirmDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    /** `destructive` (default) para borrados; `default` para el resto. */
    variant?: "destructive" | "default";
    loading?: boolean;
    onConfirm: () => void;
}
/**
 * Confirmación modal accesible. Reemplaza al `confirm()` del browser: se puede
 * estilar, se cierra con Escape y atrapa el foco.
 */
declare function ConfirmDialog({ open, onOpenChange, title, description, confirmLabel, cancelLabel, variant, loading, onConfirm, }: ConfirmDialogProps): React.JSX.Element;

interface CollapsibleProps {
    children: ReactNode;
    /** Alto colapsado en px (~3 líneas por defecto). */
    collapsedHeight?: number;
    showMoreLabel?: string;
    showLessLabel?: string;
}
/** Recorta contenido largo con un degradé y un toggle "mostrar más / menos". */
declare function Collapsible({ children, collapsedHeight, showMoreLabel, showLessLabel, }: CollapsibleProps): React.JSX.Element;

interface CopyButtonProps {
    value: string;
    label?: string;
    successMessage?: string;
    errorMessage?: string;
    className?: string;
}
declare function CopyButton({ value, label, successMessage, errorMessage, className, }: CopyButtonProps): React.JSX.Element;

interface MarkdownProps {
    children: string;
    className?: string;
}
/**
 * Markdown liviano (GFM) para resúmenes y notas.
 * Los estilos viven en la clase `.markdown` de `styles.css`.
 */
declare function Markdown({ children, className }: MarkdownProps): React.JSX.Element;

interface NoteFieldProps {
    value: string;
    onChange: (value: string) => void;
    /** Al salir del campo, barra de formato incluida: es donde se guarda. */
    onCommit?: () => void;
    /** Para el `<label>`: apunta al campo, o al botón de editar si se está leyendo. */
    id?: string;
    /** Nombre del campo cuando no tiene un `<label>` al lado. */
    "aria-label"?: string;
    placeholder?: string;
    /** `bare` va sin caja, para una nota que es parte del encabezado. */
    variant?: "default" | "bare";
    className?: string;
}
/**
 * Una nota que se lee con formato y se edita como texto.
 *
 * Tocarla abre el campo con su barra (negrita, itálica, lista, link); al salir
 * vuelve a dibujarse. Pegar una dirección sobre un texto seleccionado lo linkea.
 * Se guarda tal cual se escribió: el Markdown es solo la vista.
 */
declare function NoteField({ value, onChange, onCommit, id, "aria-label": ariaLabel, placeholder, variant, className, }: NoteFieldProps): React.JSX.Element;

interface AutocompleteProps<T> {
    value: string;
    onChange: (value: string) => void;
    options: T[];
    /** Clave única de la opción. Default: la opción convertida a string. */
    getKey?: (option: T) => string;
    /** Texto que se escribe en el input al elegir. Default: la opción como string. */
    getLabel?: (option: T) => string;
    /** Render de la fila del dropdown. Default: `getLabel`. */
    renderOption?: (option: T) => ReactNode;
    /** Qué hacer al elegir. Default: escribir `getLabel` en el input. */
    onSelect?: (option: T) => void;
    /** El servidor ya filtró: no aplicar filtro local por substring. */
    serverFiltered?: boolean;
    maxOptions?: number;
    placeholder?: string;
    id?: string;
    className?: string;
    /** Enter cuando no hay ninguna opción resaltada. */
    onEnter?: () => void;
    /** Se fue el foco del campo. Elegir una opción del dropdown no lo dispara
     * (el mousedown hace preventDefault y el input conserva el foco). */
    onBlur?: () => void;
}
/**
 * Input con sugerencias, navegable por teclado (↑ ↓ Enter Esc).
 *
 * Sirve tanto para listas de strings (médicos, instituciones, tipos) como para
 * objetos con render propio, pasando `renderOption` + `onSelect`.
 */
declare function Autocomplete<T = string>({ value, onChange, options, getKey, getLabel, renderOption, onSelect, serverFiltered, maxOptions, placeholder, id, className, onEnter, onBlur, }: AutocompleteProps<T>): React.JSX.Element;

interface FileDropzoneProps {
    onFiles: (files: File[]) => void;
    /**
     * Tipos admitidos, en el formato de react-dropzone: `{ "image/*": [] }`.
     * Omitirlo acepta cualquier archivo.
     */
    accept?: Accept;
    multiple?: boolean;
    disabled?: boolean;
    /** `sm`: fila compacta en línea. `lg`: caja grande con icono centrado. */
    size?: "sm" | "lg";
    /** Resalta la zona (ej. cuando es el destino del pegado con Ctrl+V). */
    active?: boolean;
    label?: string;
    activeLabel?: string;
    hint?: string;
    className?: string;
}
/** Zona de drag & drop + clic para adjuntar archivos. */
declare function FileDropzone({ onFiles, accept, multiple, disabled, size, active, label, activeLabel, hint, className, }: FileDropzoneProps): React.JSX.Element;

interface CameraButtonProps extends Omit<ButtonProps, "onClick" | "children"> {
    onCapture: (files: File[]) => void;
    /** `environment` (default) abre la cámara trasera; `user`, la frontal. */
    facing?: "environment" | "user";
    multiple?: boolean;
    label?: string;
}
/**
 * Botón que abre la cámara del dispositivo para sacar una foto.
 *
 * Va aparte del `FileDropzone` y no como una prop suya a propósito: el atributo
 * `capture` fuerza la cámara y deja sin acceso a la galería, así que un mismo
 * control no puede ofrecer las dos cosas. En desktop los navegadores ignoran
 * `capture` y abren el selector de archivos común, así que el botón no molesta
 * — pero normalmente se lo muestra solo en mobile.
 */
declare function CameraButton({ onCapture, facing, multiple, label, ...buttonProps }: CameraButtonProps): React.JSX.Element;

interface FilePreviewProps {
    /** URL desde donde se sirve el archivo. */
    url: string;
    filename: string;
    contentType?: string | null;
    size?: number;
    /** Miniatura / chip en vez de la previsualización completa. */
    compact?: boolean;
    downloadLabel?: string;
}
/**
 * Previsualiza un archivo según su tipo: imagen (con lightbox), PDF embebido,
 * audio, video, o una tarjeta de descarga como fallback.
 */
declare function FilePreview({ url, filename, contentType, size, compact, downloadLabel, }: FilePreviewProps): React.JSX.Element;

interface LinkPreviewProps {
    url: string;
    /** Texto del link. Default: el host. */
    title?: string;
    /** Chip en línea en vez del reproductor embebido. */
    compact?: boolean;
    openLabel?: string;
    className?: string;
}
/**
 * Muestra una URL externa: reproductor embebido si es YouTube, y si no un
 * botón para abrirla en otra pestaña.
 *
 * Es el hermano de `FilePreview` para lo que no se sube sino que se enlaza. Lo
 * que no sea http(s) igual se renderiza como texto: guardarlo y no mostrarlo
 * es peor que mostrarlo sin poder abrirlo.
 */
declare function LinkPreview({ url, title, compact, openLabel, className, }: LinkPreviewProps): React.JSX.Element;

interface SectionHeadingProps {
    /** An emoji or icon before the text. */
    icon?: ReactNode;
    children: ReactNode;
    /** Buttons, at the right. */
    actions?: ReactNode;
    className?: string;
}
/** The title of a section inside a page. */
declare function SectionHeading({ icon, children, actions, className }: SectionHeadingProps): React.JSX.Element;
interface MonthHeadingProps {
    children: ReactNode;
    /** At the right: how many, how much. */
    aside?: ReactNode;
    className?: string;
}
/** The heading of a month's rows. It holds its place while they scroll by. */
declare function MonthHeading({ children, aside, className }: MonthHeadingProps): React.JSX.Element;

interface InfiniteScrollTriggerProps {
    /** Se dispara cuando el centinela entra en viewport. */
    onLoadMore: () => void;
    /** `false` cuando ya no quedan páginas: no observa nada. */
    enabled?: boolean;
    /** Muestra el spinner y evita disparar de nuevo mientras carga. */
    loading?: boolean;
}
/**
 * Centinela para scroll infinito. Hay que renderizarlo al final de la lista;
 * cuando se vuelve visible pide la página siguiente.
 */
declare function InfiniteScrollTrigger({ onLoadMore, enabled, loading, }: InfiniteScrollTriggerProps): React.JSX.Element | null;

declare class ErrorBoundary extends Component<{
    children: ReactNode;
}, {
    failed: boolean;
}> {
    state: {
        failed: boolean;
    };
    static getDerivedStateFromError(): {
        failed: boolean;
    };
    componentDidCatch(error: Error, info: ErrorInfo): void;
    render(): string | number | boolean | React.JSX.Element | Iterable<ReactNode> | null | undefined;
}

interface LoadErrorProps {
    onRetry: () => unknown;
    retrying?: boolean;
}
declare function LoadError({ onRetry, retrying }: LoadErrorProps): React.JSX.Element;

type Theme = "light" | "dark";
/** Light or dark, remembered, with the system as default. `AppShell` applies it. */
declare function useTheme(): {
    theme: Theme;
    setTheme: (next: Theme) => void;
    toggle: () => void;
};

/** Devuelve `value` recién después de `delay` ms sin cambios. */
declare function useDebounce<T>(value: T, delay?: number): T;

/**
 * Llama a `handler` cuando se hace mousedown fuera del elemento referenciado.
 * Se usa para cerrar dropdowns y autocompletes hechos a mano.
 */
declare function useClickOutside(ref: RefObject<HTMLElement | null>, handler: () => void, enabled?: boolean): void;

/**
 * Rows that arrive, leave or move do it visibly. Put the ref on the element
 * whose **direct children** are the rows.
 *
 * It animates changes and nothing else: the first paint of a long list is
 * immediate, and it honours `prefers-reduced-motion`.
 */
declare function useAutoList<T extends HTMLElement>(): React.RefCallback<T>;

/**
 * Drives the pill that travels behind the chosen option.
 *
 * Measures the child carrying `data-active="true"` and writes its box onto the
 * indicator, so CSS can animate between the two. The first placement is not
 * animated: a pill that flies in from the corner on load is noise.
 */
declare function useIndicator<T extends HTMLElement>(active: unknown): {
    container: React.RefObject<T>;
    indicator: React.RefObject<HTMLSpanElement>;
};

declare function useMediaQuery(query: string): boolean;
/** Below the rail: colour bar on top, dock at the bottom. */
declare const PHONE = "(max-width: 767px)";

/** Une clases de Tailwind resolviendo conflictos (la última gana). */
declare function cn(...inputs: ClassValue[]): string;

/** Locale único para todas las apps. */
declare const LOCALE = "es-AR";
/**
 * Parsea `"YYYY-MM-DD"` (o un ISO completo) como fecha local.
 *
 * `new Date("2025-03-10")` la interpreta como UTC y en zonas horarias negativas
 * cae un día antes; esto evita ese corrimiento.
 */
declare function parseLocalDate(iso: string): Date;
/** `10 de marzo de 2025` */
declare function formatDate(iso: string): string;
/** `10 mar 2025` */
declare function formatShortDate(iso: string): string;
/** `10 de marzo` (sin año, para agrupados donde el año ya está en el header) */
declare function formatDayMonth(iso: string): string;
/** `Marzo de 2025` — acepta un ISO o un `Date`. */
declare function formatMonthYear(value: string | Date): string;
/** Fecha de hoy en `YYYY-MM-DD` (local, no UTC). */
declare function todayISO(): string;
declare function capitalize(value: string): string;
interface MonthGroup<T> {
    /** `YYYY-MM`. Estable, sirve como key de React. */
    key: string;
    /** `Marzo de 2026`, ya capitalizado. */
    label: string;
    items: T[];
}
/**
 * Agrupa por mes y devuelve los grupos del más reciente al más viejo.
 *
 * Los items **sin fecha caen en el mes actual**: son los que se están
 * completando, y es donde el usuario los va a buscar.
 */
declare function groupByMonth<T>(items: T[], getDate: (item: T) => string | null | undefined): MonthGroup<T>[];

declare const MONEY_LOCALE = "en-US";
declare function formatAmount(value: number, maximumFractionDigits?: number): string;
declare function formatCurrency(cents: number, currency: string): string;
/** `1,4 MB` */
declare function formatFileSize(bytes: number): string;

type FileKind = "image" | "pdf" | "audio" | "video" | "other";
/** Clasifica un archivo por su content-type para elegir cómo previsualizarlo. */
declare function fileKind(contentType: string | null | undefined): FileKind;

/**
 * Helpers de URLs externas. Hermano de `files.ts`: ahí se clasifica un archivo
 * por su content-type, acá una URL por lo que se puede hacer con ella.
 */
type LinkKind = "youtube" | "other";
/**
 * Normaliza a una URL http(s) navegable, o `null`.
 *
 * Todo lo demás (`javascript:`, `data:`, basura suelta) se descarta: estos
 * valores terminan en el `href` de un `<a>` y en el `src` de un iframe.
 */
declare function safeUrl(url: string): string | null;
/** Host sin `www.`, para etiquetar un link cuando no hay título. */
declare function linkHost(url: string): string;
/**
 * URL embebible de un video de YouTube, o `null` si la URL no lo es.
 *
 * Cubre las formas que uno pega de verdad: `watch?v=`, `youtu.be/`, `shorts/`,
 * `embed/` y `live/`, en cualquiera de los hosts de YouTube. Conserva el
 * timestamp (`?t=`) como `start`, que es la mitad de la gracia de compartir un
 * link a un momento puntual.
 *
 * Sale por `youtube-nocookie.com`: el reproductor embebido no debería dejarle
 * una cookie de tracking a quien solo quiere ver el video.
 */
declare function youtubeEmbedUrl(url: string): string | null;
/** Clasifica una URL para elegir cómo mostrarla. */
declare function linkKind(url: string): LinkKind;

/**
 * Helpers de browser con fallback para contexto no seguro.
 *
 * Estas apps se sirven por HTTP plano en la LAN (ej. `http://192.168.1.20:15011`),
 * donde `crypto.randomUUID` y `navigator.clipboard` no existen: son
 * secure-context only. De ahí los caminos alternativos.
 */
/** Id local (no persistente). */
declare function genId(): string;
/** Copia al portapapeles. Devuelve `false` si no se pudo. */
declare function copyToClipboard(text: string): Promise<boolean>;
/** Dispara la descarga de un Blob con el nombre indicado. */
declare function downloadBlob(blob: Blob, filename: string): void;
/** Serializa a JSON indentado y lo descarga. */
declare function downloadJson(data: unknown, filename: string): void;
/** Lee el `filename="..."` de un header `Content-Disposition`. */
declare function filenameFromDisposition(disposition: string | null, fallback: string): string;

/**
 * Prepara una nota para dibujarla como Markdown sin sorpresas. **Nunca se
 * guarda**: lo que se escribió queda como se escribió.
 *
 * - Dos o más renglones seguidos con `–` o `•` son una lista. Uno solo no: una
 *   raya suelta puede ser un diálogo o una aclaración.
 * - El renglón que sigue a una lista es un párrafo nuevo, no la continuación
 *   del último ítem.
 * - Una línea de guiones separa; no convierte en título al renglón de arriba.
 */
declare function noteToMarkdown(note: string): string;
/**
 * El primer renglón con texto, sin las marcas de formato: para una fila o un
 * aviso, donde los asteriscos se verían crudos. Los links quedan enteros.
 */
declare function notePreview(note: string): string;

/**
 * Runs an update inside a View Transition, so an element that carries the same
 * `view-transition-name` before and after travels between both places.
 * Without support —or with reduced motion— the update simply happens.
 *
 * `arrival` is a selector for the element at the other end: a lazy route paints
 * its fallback first, and the picture has to wait (briefly) for the real one.
 */
declare function withViewTransition(update: () => void, arrival?: string): Promise<void>;

declare class HttpError extends Error {
    readonly status: number;
    constructor(status: number, message: string);
}
interface HttpClient {
    /** URL absoluta de un path (para `<img src>`, `<a href>`, iframes…). */
    url(path: string): string;
    request<T>(path: string, init?: RequestInit): Promise<T>;
    get<T>(path: string, params?: QueryParams): Promise<T>;
    post<T>(path: string, body?: unknown): Promise<T>;
    patch<T>(path: string, body?: unknown): Promise<T>;
    del<T>(path: string): Promise<T>;
    /** POST multipart (subida de archivos). */
    postForm<T>(path: string, form: FormData): Promise<T>;
    /** PATCH multipart. */
    patchForm<T>(path: string, form: FormData): Promise<T>;
    /** Descarga el path como archivo, respetando `Content-Disposition`. */
    download(path: string, fallbackName: string): Promise<void>;
}
type QueryParams = Record<string, string | number | boolean | undefined | null | (string | number)[]>;
/** Serializa params salteando `undefined`/`null` y expandiendo arrays. */
declare function buildQuery(params?: QueryParams): string;
interface HttpClientOptions {
    trace?: boolean;
}
declare function createHttpClient(baseUrl?: string, { trace }?: HttpClientOptions): HttpClient;

/**
 * Observabilidad de desarrollo por consola.
 *
 * La conversación con el backend la loguea `createHttpClient` cuando se lo crea
 * con `{ trace: true }` — no hay que instrumentar endpoint por endpoint. Lo que
 * queda para la app es `log.event`: los hechos de dominio que no son una
 * request y que igual conviene poder seguir desde las devtools.
 *
 * Los grupos vienen colapsados: la consola queda legible de un vistazo y el
 * detalle está a un click. No usar `console.log` suelto en componentes — todo
 * pasa por acá para que el formato sea uniforme.
 */
declare const log: {
    request(method: string, path: string, payload?: unknown): void;
    response(method: string, path: string, started: number, data: unknown): void;
    failure(method: string, path: string, started: number, error: unknown): void;
    /** Un hecho de dominio digno de seguir, que no es una request. */
    event(scope: string, message: string, data?: unknown): void;
};

/**
 * Textos por defecto de los componentes del kit (UI en español).
 *
 * Cada componente que muestra texto acepta una prop para pisarlo; esto es solo
 * el default para no obligar a cablear strings en cada uso. Los textos propios
 * de cada app viven en su `lib/strings.ts`, no acá.
 */
declare const labels: {
    readonly skipToContent: "Ir al contenido";
    readonly mainNavigation: "Navegación principal";
    readonly pageError: "No se pudo mostrar esta pantalla";
    readonly reload: "Volver a cargar";
    readonly loadError: "No se pudieron cargar los datos";
    readonly retry: "Reintentar";
    readonly bold: "Negrita";
    readonly bulletList: "Lista";
    readonly cancel: "Cancelar";
    readonly clear: "Limpiar";
    readonly clearFilters: "Limpiar filtros";
    readonly clearSelection: "Limpiar selección";
    readonly close: "Cerrar";
    readonly confirm: "Confirmar";
    readonly copied: "Copiado";
    readonly copy: "Copiar";
    readonly copyError: "No se pudo copiar";
    /** Lo que dibuja `DateInput` cuando está vacío y la app no dijo otra cosa. */
    readonly datePlaceholder: "dd/mm/aaaa";
    readonly download: "Descargar";
    readonly editNote: "Editar nota";
    readonly filters: "Filtros";
    readonly format: "Formato";
    readonly dropzone: "Arrastrá archivos acá, hacé clic o pegá con Ctrl+V";
    readonly dropzoneActive: "Soltá los archivos…";
    readonly italic: "Itálica";
    readonly link: "Link";
    readonly linkHint: "Seleccioná el texto que va a llevar el link";
    readonly openLink: "Abrir enlace";
    readonly saveError: "No se pudo guardar";
    readonly saved: "Guardado";
    readonly saving: "Guardando…";
    readonly search: "Buscar…";
    readonly showLess: "Mostrar menos";
    readonly showMore: "Mostrar más";
    readonly takePhoto: "Sacar foto";
    readonly toggleTheme: "Cambiar tema";
};
type Labels = typeof labels;

export { AppBrand, AppShell, ArtBarcode, ArtColumns, ArtDots, ArtImage, ArtProfile, ArtRings, ArtTracks, Autocomplete, AutosaveIndicator, Badge, Button, CameraButton, Card, CardContent, CardFooter, CardHeader, CardTitle, Checkbox, Collapsible, ConfirmDialog, CopyButton, Cover, CoverStat, DateInput, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger, EmptyState, ErrorBoundary, Field, Figure, FileDropzone, FilePreview, FilterChip, FilterChipGroup, FilterToolbar, FormActions, HttpError, InfiniteScrollTrigger, Input, LOCALE, Label, LinkPreview, LoadError, MONEY_LOCALE, Markdown, MonthHeading, NoteField, PHONE, PageHeader, PrimaryAction, Progress, SearchInput, SectionHeading, Select, SelectionBar, Sheet, SheetBody, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger, Skeleton, SkeletonList, Spinner, Switch, Textarea, ThemeToggle, Toaster, ToggleGroup, badgeVariants, buildQuery, buttonVariants, capitalize, cn, copyToClipboard, createHttpClient, downloadBlob, downloadJson, fileKind, filenameFromDisposition, formatAmount, formatCurrency, formatDate, formatDayMonth, formatFileSize, formatMonthYear, formatShortDate, genId, groupByMonth, inputVariants, labels, linkHost, linkKind, log, notePreview, noteToMarkdown, parseLocalDate, safeUrl, todayISO, useAutoList, useAutosave, useClickOutside, useDebounce, useDetailScreen, useIndicator, useMediaQuery, useTheme, withViewTransition, youtubeEmbedUrl };
export type { AppBrandProps, AppNavItem, AppShellProps, ArtColumnsProps, ArtDotsProps, AutocompleteProps, Autosave, AutosaveIndicatorProps, AutosaveStatus, BadgeProps, ButtonProps, CameraButtonProps, CardProps, CollapsibleProps, ConfirmDialogProps, CopyButtonProps, CoverProps, CoverStatProps, DateInputProps, EmptyStateProps, FieldProps, FigureProps, FileDropzoneProps, FileKind, FilePreviewProps, FilterChipGroupProps, FilterChipOption, FilterChipProps, FilterToolbarProps, FormActionsProps, HttpClient, HttpClientOptions, InfiniteScrollTriggerProps, InputProps, Labels, LinkKind, LinkPreviewProps, LoadErrorProps, MarkdownProps, MonthGroup, MonthHeadingProps, NoteFieldProps, PageHeaderProps, ProgressProps, QueryParams, SearchInputProps, SectionHeadingProps, SelectionBarProps, SheetContentProps, SkeletonListProps, SpinnerProps, Theme, ThemeToggleProps, ToggleGroupOption, ToggleGroupProps };
