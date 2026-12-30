# Referencia de tokens

Los tokens son variables CSS definidas en `src/styles.css` y mapeadas a clases de
Tailwind por el preset. **Son la única fuente de color del sistema**: cambiar el
look de todas las apps es cambiar estos valores.

## Formato

Tripletas OKLCH sin `oklch()`:

```css
:root { --success: 0.47 0.125 152; }
.dark { --success: 0.78 0.15 152; }
```

Así Tailwind puede componer opacidad — `bg-success/10` se expande a
`oklch(var(--success) / 0.1)`. OKLCH y no HSL porque su luminosidad es la que ve
el ojo: ocho apps de ocho colores con la misma L pesan igual en pantalla.

El tema oscuro se activa con la clase `dark` en `<html>`, que es lo que maneja
`useTheme` y lo que lee `darkMode: "class"` del preset.

## Un color por app

`<html data-app="invoices">` elige el color, que es el del ícono de la app. Cada
bloque `[data-app]` de `styles.css` define cuatro valores: `--app-h` (el tono que
tiñe apenas los neutros), `--field`, `--field-ink` y `--primary`; el tema oscuro
tiene los suyos. Sin `data-app` queda un gris azulado.

En claro el campo lleva texto blanco con contraste AA. En oscuro baja a un
esmalte profundo: un color saturado de noche encandila.

Todo lo que se apoya sobre la portada va dentro de `.on-field`, que **redefine
los tokens**: por eso un `Button` del kit funciona ahí arriba sin una variante.

## Colores

| Token | Clases | Claro | Oscuro | Para qué |
|---|---|---|---|---|
| `--background` | `bg-background` | `0.993 0.002 var(--app-h)` | `0.168 0.005 75` | Fondo de la página. |
| `--foreground` | `text-foreground` | `0.205 0.014 255` | `0.945 0.005 85` | Texto. |
| `--card` | `bg-card` | `0.965 0.007 var(--app-h)` | `0.212 0.007 75` | Superficie apenas teñida: un bloque de ajustes, una ficha. |
| `--popover` | `bg-popover` | `1 0 0` | `0.25 0.008 75` | Lo que flota: menús, diálogos, hojas. |
| `--primary` | `bg-primary` `text-primary` | `0.45 0.05 250` | por app | Acción principal y acentos. **Uno por app.** |
| `--secondary` | `bg-secondary` | `0.945 0.009 var(--app-h)` | `0.262 0.008 75` | Acción secundaria. |
| `--muted` | `bg-muted` | `0.945 0.008 var(--app-h)` | `0.25 0.008 75` | Fondos apagados. |
| `--muted-foreground` | `text-muted-foreground` | `0.495 0.013 255` | `0.72 0.01 80` | Texto de apoyo. |
| `--accent` | `bg-accent` | `0.935 0.012 var(--app-h)` | `0.285 0.01 75` | Hover de lo interactivo. |
| `--destructive` | `bg-destructive` `text-destructive` | `0.52 0.2 26` | `0.73 0.16 24` | Borrar, errores. |
| `--success` | `bg-success` `text-success` | `0.47 0.125 152` | `0.78 0.15 152` | Estado OK. |
| `--warning` | `bg-warning` `text-warning` | `0.51 0.115 62` | `0.82 0.14 78` | Estado pendiente. |
| `--border` | `border-border` | `0.905 0.007 var(--app-h)` | `0.29 0.008 75` | Líneas y separadores; es el default de todo borde. |
| `--input` | `border-input` | `0.82 0.01 var(--app-h)` | `0.38 0.01 75` | Borde de los campos. |
| `--field` | `bg-field` | `0.42 0.03 250` | por app | El color pleno de la portada. **Uno por app.** |
| `--field-ink` | `bg-field-ink` | `0.88 0.04 250` | por app | El pigmento claro con que se dibuja sobre ella. |

`--border` además es el `borderColor.DEFAULT` del preset, así que el preflight de
Tailwind ya pinta **todo** borde con el token y no hace falta declararlo.

## Serie de los gráficos

Ocho ranuras categóricas —`--chart-1` … `--chart-8`, clases `bg-chart-3`,
`fill-chart-3`, `text-chart-3`, `stroke-chart-3` y sus opacidades— para
distinguir series en un gráfico. Hoy las usa solo
[expenses](https://github.com/IgnacioPieve/expenses); viven acá porque **el
color siempre es del kit**, y una categoría guarda el número de la ranura, nunca
un hex.

| Ranura | Tono | Claro | Oscuro |
|---|---|---|---|
| `--chart-1` | azul | `0.575 0.152 256` | `0.67 0.14 254` |
| `--chart-2` | naranja | `0.68 0.17 44` | `0.7 0.155 46` |
| `--chart-3` | aqua | `0.63 0.125 165` | `0.69 0.125 166` |
| `--chart-4` | amarillo | `0.76 0.155 78` | `0.78 0.145 80` |
| `--chart-5` | magenta | `0.72 0.135 354` | `0.72 0.14 354` |
| `--chart-6` | verde | `0.5 0.15 143` | `0.62 0.15 143` |
| `--chart-7` | violeta | `0.46 0.16 286` | `0.7 0.13 290` |
| `--chart-8` | rojo | `0.63 0.19 25` | `0.69 0.165 24` |

Tres reglas, y las tres son de fondo:

- **El orden es fijo y no se cicla.** El orden *es* el mecanismo de seguridad
  para daltonismo: se asignan en secuencia. Una novena serie no es un color
  nuevo —un tono generado colapsa con alguno de estos bajo protanopia—, se
  pliega en "Otros".
- **En claro, aqua, amarillo y magenta quedan abajo de 3:1 contra el blanco.**
  Eso obliga a una vía de lectura que no sea el color: etiquetas visibles al
  lado de cada marca, o una tabla. En oscuro los ocho pasan 3:1.
- **Los valores no se eligen a ojo.** Tocar uno es volver a medir la separación
  entre vecinos para protanopia y deuteranopia, y el contraste contra el fondo.

## Radios, profundidad y movimiento

| Token | Clases | Valor |
|---|---|---|
| `--radius` | `rounded-lg` | `0.875rem` |
| — | `rounded-md` / `rounded-sm` | 3px / 7px menos |
| — | `rounded-xl` / `rounded-2xl` | `1.25rem` / `1.625rem` |
| `--lift` | `shadow-lift` | La única sombra, y solo para lo que flota. |
| `--ease-out` `--ease-in` `--ease-spring` | — | Las curvas de todas las animaciones. |

Un mosaico de 40px va con `rounded-lg`: con `rounded-xl` se ve redondo.

El movimiento responde a algo que pasó —un número que cambió, una fila que se
fue, un tilde— y nunca decora la espera. Con `prefers-reduced-motion` no hay
desplazamientos.

## Tipografía

`Portada Sans` viaja en el kit (`dist/fonts/`, un solo archivo variable de 98 KB):
ninguna app carga fuentes de afuera. Es un derivado de Mona Sans bajo licencia
OFL, que reserva el nombre original; lo único distinto es que las cifras
tabulares usan el cero limpio en vez del cruzado. La licencia está al lado del
archivo, en `src/fonts/OFL.txt`.

## Clases utilitarias del kit

Definidas en `styles.css`, fuera de Tailwind:

| Clase | Para qué |
|---|---|
| `.markdown` | Estilos del contenido renderizado por `<Markdown />`: párrafos, listas, código, tablas, citas. |
| `.note-field`, `.note-input` | `<NoteField />`: mismo cuerpo de letra leyendo que escribiendo, y el campo crece con lo escrito. |
| `.record-list` | Una lista de filas sobre el fondo, separadas por líneas finas. Una `Card` adentro pierde su superficie. |
| `.record-columns` | Sumada a `.record-list`, dos columnas desde 1120px. Para filas cortas cuyo orden no se edita. |
| `.split` | Desde 1120px, el `FilterToolbar` que tenga adentro pasa a una columna fija a la derecha; abajo de eso, todo apilado. |
| `.ui-reveal` | Abre y cierra con animación según `data-open`; adentro va **un** elemento. |
| `.ui-tick` | Un `Check` que se dibuja al pasar `data-on` a verdadero. |
| `.ui-pop` `.ui-rise` | Entradas cortas para algo que acaba de aparecer. |
| `.press` | Se hunde apenas al tocarlo. |
| `.no-spinner` | Oculta las flechitas de un `<input type="number">`. |
| `.no-scrollbar` | Scroller sin barra visible, para una fila que en el teléfono se desplaza con el dedo. |
| `.field-placeholder` | El texto que `DateInput` dibuja sobre un campo vacío. Solo existe para que suba a 16px en el teléfono junto con los campos. |
| `.keep-font-size` | Deja a un campo con **su** tipografía en el teléfono, fuera del piso de 16px de abajo. Para el campo que *es* el contenido —el monto gigante de una pantalla de alta—, que si no se dibuja más chico en el teléfono que en el escritorio. Solo si ese tamaño ya es de 16px para arriba: abajo de eso vuelve el zoom de iOS. |

## Formularios en el teléfono

`styles.css` cierra los comportamientos de Safari en iOS que rompen el layout en
silencio. Están acá y no en cada app porque los causa el kit: la tipografía de
sus `Input` y el ancho nativo de los controles de fecha.

| Regla | Por qué |
|---|---|
| `input, select, textarea { font-size: 16px }` abajo de `sm` | iOS hace zoom al enfocar cualquier campo de menos de 16px —los del kit son de 14, 12 los `inputSize="sm"`— y **no lo deshace al salir**: la pantalla queda corrida y hay que pellizcar para volver. Es un **piso**, no un tamaño: un campo agrandado a propósito se sale con `.keep-font-size`, o el monto de una pantalla de alta termina más chico en el teléfono que en el escritorio. |
| `input[type="date"]` con `appearance: none` y `min-width: 0` | Safari lo trata como un control nativo con ancho propio: se sale de su caja en vez de encogerse. Hacen falta las dos reglas; con una sola sigue desbordando. |
| El campo de fecha **vacío** | Ninguna regla lo arregla: iOS no dibuja nada en un `input[type=date]` sin valor, y el `placeholder` del HTML no aplica a los campos de fecha. Un filtro sin `<Label>` queda en un rectángulo mudo hasta que tiene una fecha. Eso lo resuelve `DateInput`, que pone el texto él mismo —siempre, con o sin `placeholder`: sin él dibuja `dd/mm/aaaa`— y de paso deja el formato en español, que el nativo saca del idioma del navegador y no del `lang` del documento. |

El escritorio no se toca: la primera está detrás de un `max-width: 639px`.

## Cómo cambiar la estética de todas las apps

1. Editar los valores en `src/styles.css` (y el preset si se agrega un token nuevo).
2. `npm run build` y commitear el `dist/`.
3. Taggear la versión nueva.
4. En cada app, subir el tag y reconstruir el frontend.

Ver [development.md](development.md#publicar-una-versión).
