import { Bold, Italic, Link, List, Pencil } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { flushSync } from "react-dom";
import { labels } from "../labels";
import { cn } from "../lib/cn";
import {
  continueList,
  linkText,
  noteToMarkdown,
  pastedUrl,
  toggleBullets,
  toggleMark,
  type NoteEdit,
} from "../lib/note";
import { Markdown } from "./Markdown";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { toast } from "./ui/toaster";

export interface NoteFieldProps {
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

/** Reemplaza texto conservando el "deshacer" del navegador. */
function applyEdit(field: HTMLTextAreaElement, edit: NoteEdit) {
  field.focus();
  field.setSelectionRange(edit.from, edit.to);
  const done = edit.text
    ? document.execCommand("insertText", false, edit.text)
    : document.execCommand("delete");
  if (!done) {
    field.setRangeText(edit.text, edit.from, edit.to, "end");
    field.dispatchEvent(new Event("input", { bubbles: true }));
  }
  field.setSelectionRange(edit.selectionStart, edit.selectionEnd);
}

/**
 * Una nota que se lee con formato y se edita como texto.
 *
 * Tocarla abre el campo con su barra (negrita, itálica, lista, link); al salir
 * vuelve a dibujarse. Pegar una dirección sobre un texto seleccionado lo linkea.
 * Se guarda tal cual se escribió: el Markdown es solo la vista.
 */
export function NoteField({
  value,
  onChange,
  onCommit,
  id,
  "aria-label": ariaLabel,
  placeholder,
  variant = "default",
  className,
}: NoteFieldProps) {
  const [editing, setEditing] = useState(false);
  const [minHeight, setMinHeight] = useState<number>();
  const root = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const pressed = useRef(false);
  const leaving = useRef<() => void>();

  // Quien sale tocando otro control tiene el dedo o el mouse apoyado: si la nota
  // cambiara de alto en ese momento, el control se correría y el toque se perdería.
  useEffect(() => {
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
      leaving.current = undefined;
    };
  }, [editing]);

  const edit = () => {
    // El teclado de iOS solo sube si el foco llega dentro del mismo toque: el
    // campo tiene que existir antes de que termine este handler.
    flushSync(() => {
      setMinHeight(root.current?.offsetHeight);
      setEditing(true);
    });
    field.current?.focus();
    field.current?.setSelectionRange(value.length, value.length);
  };

  const openFromText = (event: MouseEvent) => {
    if ((event.target as Element).closest("a, button")) return;
    // Seleccionar para copiar no es querer editar.
    if (window.getSelection()?.toString()) return;
    edit();
  };

  const leave = (event: FocusEvent) => {
    if (root.current?.contains(event.relatedTarget as Node | null)) return;
    // Cambiar de app o de pestaña no es salir del campo.
    if (document.activeElement === field.current) {
      onCommit?.();
      return;
    }
    onCommit?.();
    leaving.current = () => {
      leaving.current = undefined;
      setTimeout(() => {
        if (root.current?.contains(document.activeElement)) return;
        setEditing(false);
        setMinHeight(undefined);
      }, 50);
    };
    if (!pressed.current) leaving.current();
  };

  const format = (action: (text: string, start: number, end: number) => NoteEdit) => {
    const el = field.current;
    if (el) applyEdit(el, action(el.value, el.selectionStart, el.selectionEnd));
  };

  const onPaste = (event: ClipboardEvent<HTMLTextAreaElement>) => {
    const el = event.currentTarget;
    const url = pastedUrl(event.clipboardData.getData("text/plain"));
    const edit = url && linkText(el.value, el.selectionStart, el.selectionEnd, url);
    if (!edit) return;
    event.preventDefault();
    applyEdit(el, edit);
  };

  const link = async () => {
    const el = field.current;
    if (!el) return;
    const { value: text, selectionStart: start, selectionEnd: end } = el;
    if (start === end) {
      toast(labels.linkHint);
      return;
    }
    // Lo copiado se lee con permiso (en el iPhone aparece "Pegar"). Si no lo
    // hay, o no era una dirección, queda el lugar listo para pegarla.
    const copied = await navigator.clipboard?.readText?.().catch(() => "");
    if (field.current !== el || el.value !== text) return;
    const edit = linkText(text, start, end, pastedUrl(copied ?? "") ?? "");
    if (edit) applyEdit(el, edit);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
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
    return (
      <div
        ref={root}
        onClick={openFromText}
        className={cn(
          "note-field w-full cursor-text",
          bare ? "py-2.5" : "rounded-[0.875rem] border border-input bg-background px-3.5 py-2.5",
          className,
        )}
      >
        <Button
          type="button"
          id={id}
          variant="ghost"
          size="icon-sm"
          onClick={edit}
          aria-label={labels.editNote}
          className="float-right -mr-1.5 -mt-1.5 ml-1 text-muted-foreground"
        >
          <Pencil className="size-3.5" />
        </Button>
        <Markdown>{noteToMarkdown(value)}</Markdown>
      </div>
    );
  }

  const tools = [
    { label: labels.bold, icon: Bold, run: () => format((t, s, e) => toggleMark(t, s, e, "**")) },
    { label: labels.italic, icon: Italic, run: () => format((t, s, e) => toggleMark(t, s, e, "_")) },
    { label: labels.bulletList, icon: List, run: () => format(toggleBullets) },
    { label: labels.link, icon: Link, run: link },
  ];

  return (
    <div ref={root} className="note-field w-full" onBlur={leave} onFocus={() => setEditing(true)}>
      {editing && (
        <div role="toolbar" aria-label={labels.format} className="mb-1 flex gap-1">
          {tools.map(({ label, icon: Icon, run }) => (
            <Button
              key={label}
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={label}
              title={label}
              // En el teléfono el `hover` queda pegado después del toque, y
              // parecería que la negrita sigue prendida.
              className="hover:bg-transparent active:bg-muted"
              // Sin esto el botón se lleva el foco: se baja el teclado y se
              // pierde lo seleccionado.
              onMouseDown={(event) => event.preventDefault()}
              onClick={run}
            >
              <Icon className="size-4" />
            </Button>
          ))}
        </div>
      )}
      <Textarea
        ref={field}
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={onKeyDown}
        onPaste={onPaste}
        placeholder={placeholder}
        aria-label={ariaLabel}
        rows={2}
        style={{ minHeight }}
        className={cn(
          "note-input",
          bare &&
            "min-h-0 resize-none rounded-none border-0 bg-transparent px-0 shadow-none focus-visible:ring-0",
          className,
        )}
      />
    </div>
  );
}
