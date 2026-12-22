import { site } from "@/lib/site";

// D-210: «Cotizar por WhatsApp» es el primer botón. Cada página abre el chat con su propio mensaje
// (docs/blueprint/09-oferta-y-mensaje.md §9) y manda el evento `clic_whatsapp` con la página y el lugar.
export type PaginaWhatsapp = "tienda" | "sistemas";

export const MENSAJES: Record<PaginaWhatsapp, string> = {
  tienda: "Hola, Arata. Vendo por WhatsApp y quiero cotizar una tienda. Vendo: ",
  sistemas: "Hola, Arata. Quiero ordenar esto en mi negocio: ",
};

/** Páginas que ya usan los dos botones (barra fija del celular incluida). */
export const PAGINA_POR_RUTA: Record<string, { pagina: PaginaWhatsapp; tipo: string }> = {
  "/tienda-virtual": { pagina: "tienda", tipo: "catalogo" },
  "/sistemas-a-medida": { pagina: "sistemas", tipo: "sistema" },
};

export const enlaceWhatsapp = (p: PaginaWhatsapp) => `https://wa.me/${site.phone}?text=${encodeURIComponent(MENSAJES[p])}`;
export const COTIZAR = "Cotizar por WhatsApp";
export const AGENDAR_REUNION = "Agendar reunión";
