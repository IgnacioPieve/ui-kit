# CLAUDE.md

Guidance for AI agents working in this repo. Keep it short; update it when the
truth changes. Code is in **English**, UI strings in **Spanish**.

This is the design system consumed by the eight sibling apps, which follow a
shared layout and conventions:
[invoices](https://github.com/IgnacioPieve/invoices),
[expenses](https://github.com/IgnacioPieve/expenses),
[watchlog](https://github.com/IgnacioPieve/watchlog),
[health](https://github.com/IgnacioPieve/health),
[groceries](https://github.com/IgnacioPieve/groceries),
[finance](https://github.com/IgnacioPieve/finance),
[visa](https://github.com/IgnacioPieve/Visa) and
[tasks](https://github.com/IgnacioPieve/tasks). The family-level rules live
in `~/CLAUDE.md`.

## What this is

`@pieve/ui` — tokens, a Tailwind preset, React components, hooks and helpers
shared by every personal project. The whole point is that a change here lands in
every app: **never fix a styling or shared-component bug inside an app, fix it
here**.

The repo is **public on purpose**: the apps install it from git during their
Docker build, with no credentials. Nothing sensitive lives here.

## The look ("Portada")

Every screen opens on a **cover**: a full field of the app's own colour
(`<html data-app>`) with the figure you came for and a drawing made of that
screen's data. Below it, a calm sheet: rows on the canvas with hairlines, no
boxes inside boxes. When adding or changing a screen:

- The cover shows one figure. The art comes from real data and stays
  inside the cover's margins, clear of every figure: a mark cut by the edge reads
  as a mistake. Only a landscape or a photograph reaches the edges.
- A surface (`bg-card`) is for a group of settings, not for each row. Only what
  floats has a shadow (`shadow-lift`).
- Motion answers something that happened: a value that changed, a row that left,
  a tick. Nothing animates while loading, filtering or on every visit, and
  `prefers-reduced-motion` is respected.

## Commands

Everything runs in Docker; there is no local node toolchain.

```bash
D="docker run --rm --memory=1g -v $PWD:/app -w /app -e HOME=/tmp --user $(id -u):$(id -g) node:26-alpine"

$D npm install
$D npm run typecheck    # tsc --noEmit — the gate
$D npm run build        # tsup -> dist/ (ESM + CJS + .d.ts + styles.css)
$D npm run dev          # tsup --watch
```

`$D npm test` builds and runs the autosave, HTTP and note regression tests. A green
`typecheck` plus a green `test` is the gate — but see **Traps**: green does not
prove the styles reach the apps. `scripts/measure-ui.mjs` is what proves it: it
opens every app at 390px in both themes over CDP and fails on horizontal
overflow or a field under 16px (how to run it: `docs/development.md`, or the
`measure-ui` skill).

## Architecture

| Path | Responsibility |
|---|---|
| `src/styles.css` | Design tokens + base styles. **Plain CSS on purpose** — no `@apply`, no Tailwind directives — so apps can import it without PostCSS. |
| `src/preset.ts` | Tailwind preset + `defineAppConfig`, the helper every app's `tailwind.config.ts` must use. |
| `src/components/ui/` | shadcn-style primitives, one file per primitive. No business logic. |
| `src/components/*.tsx` | Composed components built on those primitives. |
| `src/hooks/`, `src/lib/` | Hooks and framework-agnostic helpers. |
| `src/labels.ts` | Default Spanish strings for kit-internal text. |
| `dist/` | Committed build output. **Never edited by hand.** |
| `scripts/measure-ui.mjs` | Measures the apps at phone width over CDP. Not shipped to the apps' bundles. |

Apps import it *before* their own `index.css`; every rule in `styles.css` is
class-scoped so it still beats Tailwind's preflight, which is injected
afterwards. `borderColor.DEFAULT` is set in the preset so preflight itself
paints every border with the token.

## The contract with the apps

What consumers depend on, and therefore what cannot break casually:

- Apps pin a **tag** (`github:IgnacioPieve/ui-kit#vX.Y.Z`), never `main`.
- Apps call `defineAppConfig` in their `tailwind.config.ts`.
- Apps import `@pieve/ui/styles.css` before their own CSS.
- `@pieve/ui` exports components, hooks, helpers and `createHttpClient` from the
  root; the preset from `@pieve/ui/preset`; the stylesheet from
  `@pieve/ui/styles.css`.

Changing an export name or a prop is a breaking change for **eight** repos at
once — bump the tag and update all of them the same day, or don't do it. A pin
that drifts is how the kit stops mattering: a fix that reaches two apps out of
eight is not a shared design system.

## Conventions & constraints

- **Dual build (ESM + CJS) is required.** App bundlers take ESM, but Tailwind
  loads `tailwind.config.ts` through jiti, which resolves the `require`
  condition. Dropping CJS breaks every app's Tailwind config.
- **`dist/` is committed**, so apps install straight from git with no build step
  at install time and no registry. Any change to `src/` must be rebuilt in the
  **same commit**.
- Colors are always **semantic tokens** (`bg-primary`, `text-muted-foreground`),
  never literal palettes (`bg-sky-600`, `dark:bg-gray-800`). If a component needs
  a shade that does not exist, add a token — do not hardcode.
- Tokens are OKLCH triplets without `oklch()` so Tailwind can compose opacity
  (`bg-primary/10`).
- Components take a `className` and merge it with `cn()` so apps can adjust
  spacing without forking the component.
- No routing dependency: `AppShell` takes the app's `Link` and the current
  `pathname` as props.
- App-specific copy belongs in the app's `lib/strings.ts`, never in `labels.ts`.
- Releases are tags: bump `package.json`, rebuild, commit, tag `vX.Y.Z`, push.

## Commits

Gitmoji, a short subject in **English**, and a body whenever the change needs
explaining:

```
✨ Add dark mode toggle

Persists the choice in localStorage and falls back to the system preference,
so the app opens in the right theme on first load instead of flashing light.
```

Subject in the imperative, ~50 chars, no trailing period. The body is where the
*why* goes — the diff already shows the *what*. Body in English too.

## Traps

Things that fail **silently** or in a confusing way:

- **`focus-visible:ring-0` no apaga el anillo de foco.** Tailwind lo dibuja con
  `calc(var(--tw-ring-width) + var(--tw-ring-offset-width))`, así que con el
  `ring-offset-2` que trae el `Input` de la base queda un anillo de 2px del
  color primario, y abajo el del offset, del color del fondo: dos sombras del
  mismo tamaño una encima de la otra. En Safari se ve como un borde raro con
  las esquinas sucias, y en Chrome como un halo claro. Hay que apagar las dos
  (`ring-0` **y** `ring-offset-0`), que es lo que hace `variant="bare"`.

- **A note is stored exactly as typed.** `noteToMarkdown` adapts old plain text
  (dash lists, single line breaks) only to draw it; never write its output back.
- **`NoteField` waits for the pointer to lift before going back to reading.**
  The two views differ in height: swapping on blur moves the button being
  pressed and the tap is lost. The toolbar cancels `mousedown`, not
  `pointerdown`: only the first one keeps the focus in the field.

- **Tailwind v3 does not merge `content` across presets** — the app's array wins
  outright. That is why apps must go through `defineAppConfig`; otherwise classes
  that only appear inside this package's compiled components are never generated
  and the components render unstyled **with a green build in both repos**. When
  adding a component that uses a class no app writes itself, verify it lands in
  the app's built CSS (see `docs/development.md#verificación`).
- **Un comentario en `src/` también genera clases.** Tailwind escanea `dist/`
  como texto plano, sin distinguir código de comentario: nombrar entera una
  clase que se acaba de sacar la devuelve al CSS de las ocho apps. Molesta poco
  y confunde mucho, porque grepear el CSS compilado es justo como se verifica
  que el kit llegó a una app. En un comentario, la clase va partida
  (`sm:rounded-*`).
- Grepping the built CSS for variants needs the escaped form: Tailwind writes
  `data-[state=checked]:` as `data-\[state\=checked\]\:`. Use `grep -F`.
- **Una animación que escribe `transform` pisa el centrado.**
  Los keyframes reemplazan el `transform` entero: una caja centrada con
  `translate` salta en diagonal mientras entra. Lo que se posiciona con
  `transform` y además se anima declara el desplazamiento adentro de los
  keyframes, o se centra de otra forma.
- **Radix enfoca solo el primer elemento enfocable del diálogo.** En un
  formulario eso es siempre el primer campo, así que todo diálogo abría con un
  input seleccionado y, en el teléfono, con el teclado tapando media pantalla.
  El foco automático se pide (`autoFocus` en el campo que lo quiera), no se
  hereda del orden del DOM: desde v0.20.0 `DialogContent` cancela ese foco y
  enfoca el contenedor, salvo que ya haya foco adentro.
- Committing `src/` without rebuilding `dist/` ships stale code to the apps with
  no error anywhere.
- Moving an existing tag instead of creating a new one leaves apps on a cached
  tarball. Always create a new tag.
- **Nothing here fails on a narrow screen, it just leaves the box.** A header
  row that neither wraps nor scrolls does not error: the page grows sideways
  (581px inside a 390px iPhone, measured on groceries) and the sticky header
  gets cut. Anything that lines up an unknown number of children — `AppShell`,
  a toolbar — wraps or scrolls, and a component that cannot know its own width
  keeps `min-w-0`. Check it at 390px before releasing.
- **An empty `input[type=date]` draws nothing on iOS**: no `dd/mm/aaaa`, and
  `placeholder` does not apply to date fields. Without a `<Label>` next to it,
  the field is a mute rectangle. That is what `DateInput` exists for — and
  since v0.13.0 it draws `dd/mm/aaaa` itself when the app passes no
  `placeholder`, because "remember to pass a text" is not a fix: four of the
  six date fields in the family had forgotten. The native text is no
  consolation either — Chrome picks its format from the **browser's** language,
  not the document's `lang`, so an app written entirely in Spanish shows
  `mm/dd/yyyy` to anyone whose browser is in English.
- **Text drawn *over* an input has to track that input's size variant.**
  `DateInput` paints its own placeholder in a `<span>`, and the span was
  hardwired to `text-sm left-3` — which silently matches only the default size.
  In an `inputSize="sm"` field (`text-xs px-2`) the placeholder sat two pixels
  larger and four further right than the value it replaces, so typing made the
  text jump. Nothing errored and no app noticed until one asked for a
  placeholder on a small field. Any overlay of this kind reads `inputSize`.
- **A bare element selector in `styles.css` cannot beat a Tailwind utility.**
  Utilities are class selectors (0-1-0) injected *after* this file, so
  `input { font-size: 16px }` (0-0-1) loses twice over. It looks like it works
  because it does beat preflight. The iOS 16px rule was written, documented and
  **completely inert from v0.8.0 to v0.10.2** — every app still zoomed on focus
  on an iPhone — and nothing surfaced it until the computed `font-size` was
  measured at 390px and came back 14. If a base style has to beat a utility the
  components already carry, give the selector the specificity to do it
  (`html :is(input, …)`, 0-1-1) and say in a comment that the prefix is there
  for specificity and nothing else. Putting it in each component's cva instead
  looks tidier and is worse: an app passing `className="text-sm"` silently wins
  on mobile, and every call site has to remember the responsive pair.
- **`display: flex` on an `input[type=date]` detaches Chrome's calendar icon.**
  The field's inner container loses its width, so the icon sits right after
  the text, in the middle of the field — on every date field of every app,
  and it looks deliberate enough that nobody reported it. `styles.css` sets
  the date field back to `block`, everywhere except iOS (`@supports not
  (-webkit-touch-callout: none)`), which has no icon and cannot be measured
  from here. It was first written behind `@media (pointer: fine)` and shipped
  as v0.26.0 **unverified**: headless Chrome reports no pointer, so the rule
  never matched where it was being measured. v0.26.1 is the measurable one.
- **A grid cell is `min-width: auto`.** It sizes to its content, so a child that
  knows how to scroll inside itself — `FilterChipGroup` — widened the cell
  instead of scrolling, and the whole page went sideways on a phone. Anything
  laid out in a grid that can hold something wider than its share carries
  `min-w-0`; `Field` does.
- **A `<label>` is inline**, so it lands *beside* an inline child and *above* a
  block one. `Field` looked correct next to a `Select` and wrong next to a
  chip capsule, from the same code. Any wrapper that stacks a title over
  arbitrary content has to say `block`.
- **`asChild` takes exactly one element child.** `Card asChild` / `Button
  asChild` merge their classes onto the child through Radix's `Slot`, which
  throws at runtime on a fragment or on two siblings. It is what makes a
  clickable card *be* the `<a>` instead of a `<div onClick>` — and a
  `<div onClick>` is not a bug the type checker will ever mention: it is simply
  not focusable, not middle-clickable, and does not show where it goes.
- **Measure, do not read, when a style is supposed to apply.** Two of the bugs
  above (the dead 16px rule, the placeholder that ignored `inputSize`) were
  invisible in the source and obvious in `getComputedStyle`. Headless Chrome
  over CDP at a 390px viewport is a two-minute check, and
  `scripts/measure-ui.mjs` runs it over every app.

## Docs

Full documentation in [`docs/`](docs/README.md): architecture, component
reference, token reference, development guide. Update them when the truth
changes.
