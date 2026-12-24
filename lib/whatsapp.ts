import { site } from "@/lib/site";

// D-210: «Cotizar por WhatsApp» es el primer botón. Cada página abre el chat con su propio mensaje
// (docs/blueprint/09-oferta-y-mensaje.md §9) y manda el evento `clic_whatsapp` con la página y el lugar.
export type PaginaWhatsapp = "inicio" | "tienda" | "paginas" | "empresas" | "sistemas" | "guias";

export const MENSAJES: Record<PaginaWhatsapp, string> = {
  inicio: "Hola, Arata. Vengo de su página y quiero cotizar: ",
  tienda: "Hola, Arata. Vendo por WhatsApp y quiero cotizar una tienda. Vendo: ",
  paginas: "Hola, Arata. Quiero cotizar una página web para mi negocio: ",
  empresas: "Hola, Arata. Quiero cotizar el sitio de mi empresa: ",
  sistemas: "Hola, Arata. Quiero ordenar esto en mi negocio: ",
  guias: "Hola, Arata. Leí la guía y quiero cotizar: ",
};

/** Páginas que ya usan los dos botones (barra fija del celular incluida). */
export const PAGINA_POR_RUTA: Record<string, { pagina: PaginaWhatsapp; tipo?: string }> = {
  "/": { pagina: "inicio" },
  "/tienda-virtual": { pagina: "tienda", tipo: "catalogo" },
  "/paginas-web": { pagina: "paginas", tipo: "pagina" },
  "/paginas-web-empresas": { pagina: "empresas", tipo: "pagina" },
  "/sistemas-a-medida": { pagina: "sistemas", tipo: "sistema" },
  "/guias": { pagina: "guias" },
  "/guias/cuanto-cuesta-una-pagina-web": { pagina: "guias", tipo: "pagina" },
  "/guias/cuanto-cuesta-una-tienda-virtual": { pagina: "guias", tipo: "catalogo" },
  "/guias/catalogo-de-whatsapp-o-tienda-virtual": { pagina: "guias", tipo: "catalogo" },
  "/guias/excel-programa-o-aplicacion-a-la-medida": { pagina: "guias", tipo: "sistema" },
};

export const enlaceWhatsapp = (p: PaginaWhatsapp) => `https://wa.me/${site.phone}?text=${encodeURIComponent(MENSAJES[p])}`;
/** ¿Este botón abre nuestro WhatsApp? (el panel puede cambiarlo por otro enlace) */
export const esWhatsapp = (enlace: string) => enlace.startsWith("https://wa.me/");
export const COTIZAR = "Cotizar por WhatsApp";
export const AGENDAR_REUNION = "Agendar reunión";
