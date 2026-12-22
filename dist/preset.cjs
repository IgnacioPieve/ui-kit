'use strict';

var animate = require('tailwindcss-animate');

function _interopDefault (e) { return e && e.__esModule ? e : { default: e }; }

var animate__default = /*#__PURE__*/_interopDefault(animate);

// src/preset.ts
var uiContent = ["./node_modules/@pieve/ui/dist/**/*.{js,cjs}"];
var preset = {
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Portada Sans"', "system-ui", "sans-serif"]
      },
      colors: {
        border: "oklch(var(--border) / <alpha-value>)",
        input: "oklch(var(--input) / <alpha-value>)",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background) / <alpha-value>)",
        foreground: "oklch(var(--foreground) / <alpha-value>)",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground) / <alpha-value>)"
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground) / <alpha-value>)"
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground) / <alpha-value>)"
        },
        success: {
          DEFAULT: "oklch(var(--success) / <alpha-value>)",
          foreground: "oklch(var(--success-foreground) / <alpha-value>)"
        },
        warning: {
          DEFAULT: "oklch(var(--warning) / <alpha-value>)",
          foreground: "oklch(var(--warning-foreground) / <alpha-value>)"
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)"
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground) / <alpha-value>)"
        },
        card: {
          DEFAULT: "oklch(var(--card) / <alpha-value>)",
          foreground: "oklch(var(--card-foreground) / <alpha-value>)"
        },
        popover: {
          DEFAULT: "oklch(var(--popover) / <alpha-value>)",
          foreground: "oklch(var(--popover-foreground) / <alpha-value>)"
        },
        // The cover's field and the pigment its drawing uses.
        field: {
          DEFAULT: "oklch(var(--field) / <alpha-value>)",
          ink: "oklch(var(--field-ink) / <alpha-value>)"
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
          8: "oklch(var(--chart-8) / <alpha-value>)"
        }
      },
      // El preflight de Tailwind emite `*, ::before, ::after { border-color:
      // theme(borderColor.DEFAULT) }`, así que con esto todo borde arranca en
      // el token correcto y no hace falta un `* { @apply border-border }`.
      borderColor: {
        DEFAULT: "oklch(var(--border) / <alpha-value>)"
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 3px)",
        sm: "calc(var(--radius) - 7px)",
        xl: "1.25rem",
        "2xl": "1.625rem"
      },
      boxShadow: { lift: "var(--lift)" },
      opacity: { 12: "0.12" },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" }
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" }
        }
      }
    }
  },
  plugins: [animate__default.default]
};
function defineAppConfig(config) {
  return {
    ...config,
    presets: [preset, ...config.presets ?? []],
    content: Array.isArray(config.content) ? [...uiContent, ...config.content] : { ...config.content, files: [...uiContent, ...config.content.files] }
  };
}

exports.defineAppConfig = defineAppConfig;
exports.preset = preset;
exports.uiContent = uiContent;
//# sourceMappingURL=preset.cjs.map
//# sourceMappingURL=preset.cjs.map