import type { FotoDef } from "@/components/v2/Foto";
import { tienda } from "./tienda";

// Fotos del sitio (D-219). De dónde sale cada una (docs/blueprint/11-rediseno.md §3):
// - local-ipol, productos-caravana, teclado-caravana, danrodedm: publicadas por el cliente en el sitio que le hicimos.
// - celular-*, portatil-*, cierre y el video de la portada: render propio con las capturas reales de esos sitios.
// - escritorio: Shixart1985, CC BY 2.0, Wikimedia Commons (el crédito va en el footer).
// Regla: una foto de banco nunca hace de cliente, de equipo ni de testimonio.

const pedido = { tipo: "pedido" as const, titulo: tienda.hero.pedido.titulo, lineas: tienda.hero.pedido.lineas.map((l) => ({ ...l, cantidad: `${l.cantidad} und.` })), entrega: tienda.hero.pedido.entrega };

const celularCaravana: FotoDef = { src: "/fotos/celular-caravana.webp", alt: "La tienda de Caravana abierta en un celular" };
const celularIpol: FotoDef = { src: "/fotos/celular-ipol.webp", alt: "La tienda de Ipol abierta en un celular" };
const portatil: FotoDef = { src: "/fotos/portatil-danrodedm.webp", alt: "La página de Danrodedm abierta en un computador portátil" };
const local: FotoDef = { src: "/fotos/local-ipol.webp", alt: "Local de Ipol en el centro de Bogotá, con vitrinas de accesorios de celular", foco: "46% 50%" };
const productos: FotoDef = { src: "/fotos/productos-caravana.webp", alt: "Audífonos de varios colores que vende Caravana, sobre una mesa blanca" };
const teclado: FotoDef = { src: "/fotos/teclado-caravana.webp", alt: "Caja de un teclado gamer que vende Caravana" };

export const fotos = {
  nosotros: [
    { ...teclado, pieza: { tipo: "producto", nombre: "Teclado Gamer Marvo Soldat 20", precio: "$\u00A0120.000", estado: "En la tienda" } },
    { ...local, pieza: { tipo: "etapas", titulo: "Pedido para recoger", etapas: ["Nuevo", "Listo", "Entregado"], actual: 1 } },
    { ...portatil, pieza: { tipo: "direccion", url: "danrodedm.com" } },
    { ...celularIpol, pieza: { tipo: "chat", mensajes: [{ texto: "¿Cómo subo un producto nuevo?" }, { texto: "Entra a tu panel y te voy mostrando.", mio: true }] } },
  ] as FotoDef[],
  tienda: {
    portada: { ...productos, pieza: pedido } as FotoDef,
    incluye: {
      carrito: celularCaravana,
      pedido: { ...local, pieza: pedido },
      productos: { ...teclado, pieza: { tipo: "producto", nombre: "Teclado Gamer Marvo Soldat 20", precio: "$\u00A0120.000", estado: "En la tienda" } },
      panelTienda: { ...celularIpol, pieza: { tipo: "etapas", titulo: "Pedido de la web", etapas: ["Nuevo", "Empacado", "Enviado"], actual: 1 } },
    } as Record<string, FotoDef>,
  },
  paginas: {
    portada: portatil,
    incluye: {
      whatsapp: { ...celularIpol, pieza: { tipo: "chat", mensajes: [{ texto: "Hola, vi tu página. ¿Me cotizas?" }] } },
      dominio: { src: "/fotos/danrodedm.webp", alt: "Técnico revisando una pieza de metal, foto de la página de Danrodedm", foco: "78% 50%", pieza: { tipo: "direccion", url: "danrodedm.com" } },
    } as Record<string, FotoDef>,
  },
  empresas: {
    portada: { src: "/fotos/danrodedm.webp", alt: "Técnico revisando una pieza de metal, foto de la página de Danrodedm", foco: "80% 50%", pieza: { tipo: "direccion", url: "danrodedm.com" } } as FotoDef,
    incluye: {
      servicios: portatil,
      contacto: { ...celularIpol, pieza: { tipo: "chat", mensajes: [{ texto: "Hola, vi su página. ¿Nos cotizan?" }] } },
    } as Record<string, FotoDef>,
  },
  sistemas: { ...local, pieza: { tipo: "etapas", titulo: "Pedido para recoger", etapas: ["Nuevo", "Listo", "Entregado"], actual: 1 } } as FotoDef,
};
