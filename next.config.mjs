/** @type {import('next').NextConfig} */

// Content-Security-Policy: la landing solo carga recursos propios.
// 'unsafe-inline' es necesario para los scripts/estilos que Next inyecta
// (hidratación, next/font, estilos inline de framer-motion).
// En desarrollo, Next necesita 'unsafe-eval' (Hot Reload) y ws: (HMR socket);
// en producción se usa la versión estricta.
import { CLARITY_ID } from "./lib/clarity.mjs";
import { PIXEL_ID } from "./lib/pixel.mjs";

const isDev = process.env.NODE_ENV === "development";

// Google Tag Manager carga desde googletagmanager.com; los tags que se
// administran dentro (GA4, etc.) envían datos a google-analytics.com /
// analytics.google.com (incluidos endpoints regionales). El iframe de respaldo
// sin JS de GTM requiere frame-src hacia googletagmanager.com.
// Cal.com (calendario de /agendar, D-012): su embed.js carga desde app.cal.com y
// pinta el calendario en un iframe de app.cal.com / cal.com. Solo se pide al
// llegar al último paso del formulario.
const cal = "https://app.cal.com https://cal.com";
// Microsoft Clarity (D-132): el script sale de www.clarity.ms y scripts.clarity.ms, manda los datos a
// *.clarity.ms y usa c.bing.com para su cookie. Solo se permite si el sitio tiene un ID de Clarity.
const clarity = CLARITY_ID
  ? { script: " https://www.clarity.ms https://scripts.clarity.ms", conexion: " https://*.clarity.ms https://c.bing.com", img: " https://*.clarity.ms https://c.bing.com" }
  : { script: "", conexion: "", img: "" };
// Pixel de Meta (D-203): el script sale de connect.facebook.net y manda los eventos a www.facebook.com/tr
// (por fetch o con una imagen). Solo se permite si el sitio tiene el ID del pixel.
const meta = PIXEL_ID
  ? { script: " https://connect.facebook.net", conexion: " https://connect.facebook.net https://www.facebook.com", img: " https://www.facebook.com" }
  : { script: "", conexion: "", img: "" };
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://app.cal.com${clarity.script}${meta.script}${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com https://*.googletagmanager.com https://www.google.com${clarity.img}${meta.img}`,
  "font-src 'self' data:",
  // GA4 manda cada evento a *.google-analytics.com y una copia a www.google.com/g/collect (D-096).
  `connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.google.com${clarity.conexion}${meta.conexion} ${cal}${isDev ? " ws:" : ""}`,
  `frame-src https://www.googletagmanager.com ${cal}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

// Panel en su propio proyecto de Vercel (D-115): el MISMO repositorio se publica dos veces.
// - Proyecto del panel: PANEL_SOLO=1 → panel.aratasan.com abre el panel y todo lo demás va a www.
// - Proyecto del sitio: PANEL_URL=https://panel.aratasan.com → /panel… redirige al subdominio.
// - Local (sin ninguna): todo igual, el panel en localhost:3000/panel.
// Son redirecciones fijas (no corren código): las páginas públicas no pagan nada extra.
const PANEL_SOLO = process.env.PANEL_SOLO === "1";
const PANEL_URL = (process.env.PANEL_URL ?? "").replace(/\/$/, "");
const SITIO = "https://www.aratasan.com";

function redireccionesPanel() {
  if (PANEL_SOLO) {
    return [
      { source: "/", destination: "/panel", permanent: false },
      // Todo lo que no sea panel, su API (acceso, textos publicados, aviso diario y avisos de Cal.com), los archivos de Next o robots/ícono → al sitio público
      {
        source: "/:ruta((?!panel(?:/|$)|api/auth/|api/sitio$|api/avisos/|api/cal/|_next/|robots\\.txt$|icon\\.svg$|favicon\\.ico$).+)",
        destination: `${SITIO}/:ruta`,
        permanent: false,
      },
    ];
  }
  if (PANEL_URL) {
    return [
      { source: "/panel", destination: `${PANEL_URL}/panel`, permanent: false },
      { source: "/panel/:ruta*", destination: `${PANEL_URL}/panel/:ruta*`, permanent: false },
      { source: "/api/auth/:ruta*", destination: `${PANEL_URL}/api/auth/:ruta*`, permanent: false },
    ];
  }
  return [];
}

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false, // no revelar "X-Powered-By: Next.js"
  agentRules: false, // no inyectar el bloque de reglas de Next en CLAUDE.md
  experimental: {
    // El CSS va dentro del HTML: quita la petición que bloqueaba el primer pintado (LCP)
    inlineCss: true,
  },
  // Lanzamiento v2 (D-091): la muestra /v2 pasó a ser el Inicio.
  async redirects() {
    return [
      { source: "/v2", destination: "/", permanent: true },
      // D-211: una página por servicio
      { source: "/catalogos-y-sistemas", destination: "/tienda-virtual", permanent: true },
      // D-208: caso oculto por ahora (temporal, para que Google no lo olvide)
      { source: "/portafolio/arata-print", destination: "/portafolio", permanent: false },
      // D-218: su sitio está fuera de línea
      { source: "/portafolio/boost-your-menu", destination: "/portafolio", permanent: false },
      // D-232: el enlace del mensaje a un prospecto (D-174) trae ?p=código. Se marca aquí de dónde viene, para que
      // Analytics no lo cuente como «directo»: el mensaje no cambia y los que ya se enviaron también quedan marcados.
      // Conserva tipo y p; no lleva datos personales.
      {
        source: "/agendar",
        has: [{ type: "query", key: "p", value: "[0-9a-f]{10}" }],
        missing: [{ type: "query", key: "utm_source" }],
        destination: "/agendar?utm_source=whatsapp&utm_medium=prospecto",
        permanent: false,
      },
      ...redireccionesPanel(),
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // El service worker de avisos del panel siempre se revisa al abrir (D-119)
      { source: "/panel/sw.js", headers: [{ key: "Cache-Control", value: "no-cache" }] },
    ];
  },
};

export default nextConfig;
