/**
 * Notas: texto plano con un poco de Markdown. Lo que está acá es puro —texto
 * entra, texto sale— para poder probarlo sin navegador.
 */

/** Un reemplazo sobre el texto y dónde queda la selección después. */
export interface NoteEdit {
  from: number;
  to: number;
  text: string;
  selectionStart: number;
  selectionEnd: number;
}

const BULLET = /^(\s*)[-*+–•]\s+/;
const LIST_PREFIX = /^\s*(?:[-*+–•]|\d+[.)])\s+/;
const LOOSE_BULLET = /^(\s*)[–•]\s+(?=\S)/;
const FENCE = /^\s*(?:```|~~~)/;
/** Bajo un renglón de texto, Markdown lo leería como "lo de arriba es título". */
const UNDERLINE = /^\s{0,3}(?:-+|=+)\s*$/;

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
export function noteToMarkdown(note: string): string {
  const lines = note.split(/\r?\n/);
  const out: string[] = [];
  let fenced = false;
  lines.forEach((line, i) => {
    if (FENCE.test(line)) fenced = !fenced;
    else if (!fenced) {
      const previous = lines[i - 1] ?? "";
      const loose = (other?: string) => other !== undefined && LOOSE_BULLET.test(other);
      if (loose(line) && (loose(lines[i - 1]) || loose(lines[i + 1]))) {
        line = line.replace(LOOSE_BULLET, "$1- ");
      }
      const afterList =
        LIST_PREFIX.test(previous) && !LIST_PREFIX.test(line) && /^\S/.test(line);
      if (previous.trim() && (afterList || UNDERLINE.test(line))) out.push("");
    }
    out.push(line);
  });
  return out.join("\n");
}

const STRIP: [RegExp, string][] = [
  [/(\*\*|__)(?=\S)(.+?)(?<=\S)\1/g, "$2"],
  [/~~(?=\S)(.+?)(?<=\S)~~/g, "$1"],
  [/(?<![\w*])\*(?=[^\s*])(.+?)(?<=[^\s*])\*(?![\w*])/g, "$1"],
  [/(?<!\w)_(?=\S)(.+?)(?<=\S)_(?!\w)/g, "$1"],
  [/`([^`]+)`/g, "$1"],
];

/**
 * El primer renglón con texto, sin las marcas de formato: para una fila o un
 * aviso, donde los asteriscos se verían crudos. Los links quedan enteros.
 */
export function notePreview(note: string): string {
  const line = note.split(/\r?\n/).find((l) => l.trim()) ?? "";
  return line
    .trim()
    .replace(/^(?:#{1,6}|>)\s+/, "")
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1")
    .split(/(https?:\/\/[^\s*]+)/)
    .map((part, i) =>
      i % 2 ? part : STRIP.reduce((text, [mark, by]) => text.replace(mark, by), part),
    )
    .join("")
    // Una marca que envolvía a un link quedó partida a sus dos lados.
    .replace(/(\*\*|__)(https?:\/\/[^\s*]+)\1/g, "$2");
}

/**
 * Pone o saca `mark` alrededor de la selección. Sin selección toma la palabra
 * donde está el cursor, y si no hay palabra deja el cursor entre las marcas.
 */
export function toggleMark(
  value: string,
  start: number,
  end: number,
  mark: string,
): NoteEdit {
  if (start === end) {
    while (start > 0 && /[\p{L}\p{N}]/u.test(value[start - 1]!)) start--;
    while (end < value.length && /[\p{L}\p{N}]/u.test(value[end]!)) end++;
  }
  // Al seleccionar en el teléfono suele venir un espacio de más, y
  // `**Total **` no es negrita.
  while (end > start && /\s/.test(value[end - 1]!)) end--;
  while (start < end && /\s/.test(value[start]!)) start++;

  const size = mark.length;
  const selected = value.slice(start, end);
  if (value.slice(start - size, start) === mark && value.slice(end, end + size) === mark && start >= size) {
    return {
      from: start - size,
      to: end + size,
      text: selected,
      selectionStart: start - size,
      selectionEnd: end - size,
    };
  }

  // Renglón por renglón: una marca no cruza párrafos ni ítems de lista.
  const marked = (body: string) =>
    body.length > size * 2 && body.startsWith(mark) && body.endsWith(mark);
  const parts = selected.split("\n").map((line) => {
    const prefix = LIST_PREFIX.exec(line)?.[0] ?? /^\s*/.exec(line)![0];
    const rest = line.slice(prefix.length);
    const body = rest.trimEnd();
    return { prefix, body, tail: rest.slice(body.length) };
  });
  const filled = parts.filter((part) => part.body);
  const remove = filled.length > 0 && filled.every((part) => marked(part.body));
  const text = selected
    ? parts
        .map(({ prefix, body, tail }) => {
          if (!body) return prefix + tail;
          if (remove) return prefix + body.slice(size, -size) + tail;
          return prefix + (marked(body) ? body : mark + body + mark) + tail;
        })
        .join("\n")
    : mark + mark;
  // Con un solo renglón queda seleccionado el texto, sin las marcas: así
  // tocar otra vez el botón las saca.
  const inner = !selected || (parts.length === 1 && !remove && !parts[0]!.prefix);
  return {
    from: start,
    to: end,
    text,
    selectionStart: start + (inner ? size : 0),
    selectionEnd: start + text.length - (inner ? size : 0),
  };
}

/** La dirección que hay en un texto copiado, si es solo eso. */
export function pastedUrl(text: string): string | null {
  const url = text.trim();
  if (!/^(?:https?:\/\/|www\.)\S+$/i.test(url)) return null;
  // Un paréntesis o un `<` cortarían el link de Markdown antes de tiempo.
  return (/^www\./i.test(url) ? `https://${url}` : url)
    .replace(/\(/g, "%28")
    .replace(/\)/g, "%29")
    .replace(/</g, "%3C")
    .replace(/>/g, "%3E");
}

/**
 * Le pone un link al texto seleccionado; si ya tenía uno, cambia la dirección.
 * Sin `url` deja el cursor donde va, para pegarla. `null` cuando no hay un
 * texto que linkear: nada, varios renglones, u otra dirección.
 */
export function linkText(
  value: string,
  start: number,
  end: number,
  url: string,
): NoteEdit | null {
  while (end > start && /\s/.test(value[end - 1]!)) end--;
  while (start < end && /\s/.test(value[start]!)) start++;
  let label = value.slice(start, end);
  if (!label || label.includes("\n") || pastedUrl(label)) return null;

  const whole = /^\[([^\]]+)\]\([^)\s]*\)$/.exec(label);
  const rest = /^\]\([^)\s]*\)/.exec(value.slice(end));
  if (whole) label = whole[1]!;
  else if (rest && value[start - 1] === "[") {
    start--;
    end += rest[0].length;
  } else label = label.replace(/[[\]]/g, "\\$&");

  const text = `[${label}](${url})`;
  const caret = start + text.length - (url ? 0 : 1);
  return { from: start, to: end, text, selectionStart: caret, selectionEnd: caret };
}

/** Pone o saca la viñeta de cada renglón que toca la selección. */
export function toggleBullets(value: string, start: number, end: number): NoteEdit {
  const from = value.lastIndexOf("\n", start - 1) + 1;
  const next = value.indexOf("\n", end);
  const to = next === -1 ? value.length : next;
  const lines = value.slice(from, to).split("\n");
  const filled = lines.filter((line) => line.trim());
  const remove = filled.length > 0 && filled.every((line) => BULLET.test(line));
  const text = lines
    .map((line) => {
      if (remove) return line.replace(BULLET, "$1");
      if (BULLET.test(line) || (!line.trim() && lines.length > 1)) return line;
      return `- ${line}`;
    })
    .join("\n");
  const caret = from + text.length;
  return {
    from,
    to,
    text,
    selectionStart: start === end ? Math.max(from, caret - (to - end)) : from,
    selectionEnd: start === end ? Math.max(from, caret - (to - end)) : caret,
  };
}

/**
 * Enter dentro de una lista: abre el ítem siguiente, o termina la lista si el
 * actual está vacío. `null` es un Enter común.
 */
export function continueList(value: string, caret: number): NoteEdit | null {
  const from = value.lastIndexOf("\n", caret - 1) + 1;
  const line = value.slice(from, caret);
  const match = /^(\s*)(?:([-*+–•])|(\d+)([.)]))\s+/.exec(line);
  if (!match) return null;
  if (line === match[0]) {
    return { from, to: caret, text: "", selectionStart: from, selectionEnd: from };
  }
  const [, indent, bullet, number, dot] = match;
  const text = `\n${indent}${bullet ?? `${Number(number) + 1}${dot}`} `;
  const at = caret + text.length;
  return { from: caret, to: caret, text, selectionStart: at, selectionEnd: at };
}
