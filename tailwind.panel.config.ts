import type { Config } from "tailwindcss";
import base from "./tailwind.config";

// Tailwind SOLO del panel (D-115). Mismo tema que el sitio; solo lee los archivos del
// panel. Lo usa `npm run panel:css` (styles/panel.src.css → styles/panel.generated.css), FUERA de Next.
// Así las clases del panel no engordan el CSS que va dentro de cada página pública (el sitio lo pone
// en línea para abrir rápido).
// OJO (D-126): no poner aquí `corePlugins: { preflight: false }`. panel.src.css no usa
// `@tailwind base`, así que no hace falta.
// OJO (D-135): nunca usar esta config con `@config` dentro de un CSS que importe Next. Dos configs de
// Tailwind en el mismo proceso de Next se pisan según el orden de construcción y el sitio sale sin estilos.
// D-136: el panel tiene sus propias superficies, un paso más claras y menos saturadas que las del
// sitio, para que las tarjetas se separen del fondo (el sitio usa surface 1/2/3 casi iguales a ink).
const colores = (base.theme?.extend?.colors ?? {}) as Record<string, unknown>;
const config: Config = {
  ...base,
  content: [
    "./app/(panel)/**/*.{ts,tsx}",
    "./components/panel/**/*.{ts,tsx}",
  ],
  theme: {
    ...base.theme,
    extend: {
      ...base.theme?.extend,
      // D-220: el panel conserva su escala, sus radios y su espaciado; los del sitio cambiaron.
      borderRadius: {
        xl: "1.25rem",
        "2xl": "1.75rem",
        // v2
        btn: "10px",
        frame: "16px",
        card: "24px",
        foto: "clamp(28px, 3.4vw, 48px)", // D-219: fotos grandes
      },
      letterSpacing: {
        // v2: títulos enormes y apretados (estilo de referencia 21st.dev)
        display: "-0.04em",
        heading: "-0.03em",
      },
      fontSize: {
        // v2: escala mobile-first (360 px → crece con el viewport)
        // medido: 3 líneas en 360–430 px y 2 en escritorio (regla CLAUDE.md: máx. 3)
        "v2-hero": ["clamp(1.8rem, 5.8vw, 4.25rem)", { lineHeight: "1" }],
        "v2-h2": ["clamp(1.9rem, 4.4vw, 3.4rem)", { lineHeight: "1.02" }],
        "v2-h3": ["clamp(1.25rem, 2vw, 1.5rem)", { lineHeight: "1.15" }],
        "v2-lead": ["clamp(1.05rem, 1.4vw, 1.25rem)", { lineHeight: "1.55" }],
      },
      // D-149: colores que cambian con el tema (oscuro/claro) como variables de styles/panel.src.css.
      // `white` también: en claro, text-white / bg-white/5 / border-white/10 pasan a tinta.
      // Fijos: brand (botones), ink y `blanco` (texto sobre morado). `lime` cambia en claro a morado (D-151).
      colors: {
        ...colores,
        white: "rgb(var(--pn-fg) / <alpha-value>)",
        blanco: "#FFFFFF",
        fog: { DEFAULT: "rgb(var(--pn-fog) / <alpha-value>)", dim: "rgb(var(--pn-fog-dim) / <alpha-value>)" },
        noche: "rgb(var(--pn-noche) / <alpha-value>)",
        canvas: "rgb(var(--pn-canvas) / <alpha-value>)", // zona de contenido (la barra lateral va sobre noche)
        surface: {
          1: "rgb(var(--pn-s1) / <alpha-value>)",
          2: "rgb(var(--pn-s2) / <alpha-value>)",
          3: "rgb(var(--pn-s3) / <alpha-value>)",
        },
        serie: "rgb(var(--pn-serie) / <alpha-value>)", // D-159: barras y líneas (blanco / morado en claro)
        dato: "rgb(var(--pn-dato) / <alpha-value>)", // lima de las cifras (en claro, morado legible, D-151)
        lime: "rgb(var(--pn-lima) / <alpha-value>)", // rellenos de dato (en claro, morado claro con texto ink, D-151)
        alerta: { DEFAULT: "rgb(var(--pn-alerta) / <alpha-value>)", fuerte: "rgb(var(--pn-alerta-fuerte) / <alpha-value>)" },
        ambar: "rgb(var(--pn-ambar) / <alpha-value>)",
        verde: "rgb(var(--pn-verde) / <alpha-value>)", // semáforo (D-155)
      },
    },
  },
};

export default config;
