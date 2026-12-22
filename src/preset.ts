import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

/**
 * Glob del código compilado del kit.
 *
 * Tailwind tiene que escanearlo para generar las clases que usan los
 * componentes del kit y que la app quizá nunca escriba (`bg-popover`,
 * `ring-ring`, `data-[state=checked]:…`). Ojo: Tailwind v3 **no** mergea el
 * `content` de los presets — el de la app lo pisa entero —, así que esto se
 * concatena a mano en `defineAppConfig`.
 */
export const uiContent = ["./node_modules/@pieve/ui/dist/**/*.{js,cjs}"];

/** Preset de Tailwind del design system. Ver `defineAppConfig`. */
export const preset = {
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Portada Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        border: "oklch(var(--border) / <alpha-value>)",
        input: "oklch(var(--input) / <alpha-value>)",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background) / <alpha-value>)",
        foreground: "oklch(var(--foreground) / <alpha-value>)",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground) / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground) / <alpha-value>)",
        },
        success: {
          DEFAULT: "oklch(var(--success) / <alpha-value>)",
          foreground: "oklch(var(--success-foreground) / <alpha-value>)",
        },
        warning: {
          DEFAULT: "oklch(var(--warning) / <alpha-value>)",
          foreground: "oklch(var(--warning-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground) / <alpha-value>)",
        },
        card: {
          DEFAULT: "oklch(var(--card) / <alpha-value>)",
          foreground: "oklch(var(--card-foreground) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "oklch(var(--popover) / <alpha-value>)",
          foreground: "oklch(var(--popover-foreground) / <alpha-value>)",
        },
        // The cover's field and the pigment its drawing uses.
        field: {
          DEFAULT: "oklch(var(--field) / <alpha-value>)",
          ink: "oklch(var(--field-ink) / <alpha-value>)",
        },
        // Las ocho ranuras de serie de los gráficos, en orden fijo. Se emiten
        // como colores para que `fill-chart-3` o `bg-chart-3/20` existan sin
        // que ninguna app escriba un hex. Ver `src/styles.css` para el porqué
        // de los valores y para la obligación de etiquetar en modo claro.
        chart: {
          1: "oklch(var(--chart-1) / <alpha-value>)",
          2: "oklch(var(--chart-2) / <alpha-value>)",
          3: "oklch(var(--chart-3) / <alpha-value>)",
          4: "oklch(var(--chart-4) / <alpha-value>)",
          5: "oklch(var(--chart-5) / <alpha-value>)",
          6: "oklch(var(--chart-6) / <alpha-value>)",
          7: "oklch(var(--chart-7) / <alpha-value>)",
          8: "oklch(var(--chart-8) / <alpha-value>)",
        },
      },
      // El preflight de Tailwind emite `*, ::before, ::after { border-color:
      // theme(borderColor.DEFAULT) }`, así que con esto todo borde arranca en
      // el token correcto y no hace falta un `* { @apply border-border }`.
      borderColor: {
        DEFAULT: "oklch(var(--border) / <alpha-value>)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 3px)",
        sm: "calc(var(--radius) - 7px)",
        xl: "1.25rem",
        "2xl": "1.625rem",
      },
      boxShadow: { lift: "var(--lift)" },
      opacity: { 12: "0.12" },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
    },
  },
  plugins: [animate],
} satisfies Partial<Config>;

/**
 * Arma el `tailwind.config.ts` de una app: aplica el preset y agrega el
 * `content` del kit al de la app.
 *
 * ```ts
 * import { defineAppConfig } from "@pieve/ui/preset";
 * export default defineAppConfig({
 *   content: ["./index.html", "./src/**\/*.{ts,tsx}"],
 * });
 * ```
 *
 * Usar esto en vez de `presets: [preset]` a mano: si la app declara su propio
 * `content` sin incluir el del kit, los componentes salen sin estilos.
 */
export function defineAppConfig(config: Config): Config {
  return {
    ...config,
    presets: [preset, ...(config.presets ?? [])],
    content: Array.isArray(config.content)
      ? [...uiContent, ...config.content]
      : { ...config.content, files: [...uiContent, ...config.content.files] },
  };
}
