import type { FotoDef } from "@/components/v2/Foto";
import { tienda } from "./tienda";

// Fotos del sitio (D-219). De dónde sale cada una (docs/blueprint/11-rediseno.md §3):
// - local-ipol, productos-caravana, teclado-caravana, danrodedm: publicadas por el cliente en el sitio que le hicimos.
// - celular-* y portatil-*: render propio con las capturas reales de esos sitios.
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
    incluye: {
      carrito: celularCaravana,
      pedido: { ...local, pieza: pedido },
      productos: { ...teclado, pieza: { tipo: "producto", nombre: "Teclado Gamer Marvo Soldat 20", precio: "$\u00A0120.000", estado: "En la tienda" } },
      panelTienda: { ...celularIpol, pieza: { tipo: "etapas", titulo: "Pedido de la web", etapas: ["Nuevo", "Empacado", "Enviado"], actual: 1 } },
    } as Record<string, FotoDef>,
  },
  paginas: {
    incluye: {
      whatsapp: { ...celularIpol, pieza: { tipo: "chat", mensajes: [{ texto: "Hola, vi tu página. ¿Me cotizas?" }] } },
      dominio: { src: "/fotos/danrodedm.webp", alt: "Técnico revisando una pieza de metal, foto de la página de Danrodedm", foco: "78% 50%", pieza: { tipo: "direccion", url: "danrodedm.com" } },
    } as Record<string, FotoDef>,
  },
  empresas: {
    incluye: {
      servicios: portatil,
      contacto: { ...celularIpol, pieza: { tipo: "chat", mensajes: [{ texto: "Hola, vi su página. ¿Nos cotizan?" }] } },
    } as Record<string, FotoDef>,
  },
};

// Lo que muestra la portada de cada página de servicio (D-220): pantallas reales, tomadas el 23 dic 2026.
// - tienda-*: la tienda de Caravana en el celular (catálogo, producto y pedido armado; no se envió).
// - sistema-clientes: nuestro panel en modo ejemplo (negocio y clientes ficticios; el pie lo dice).
export const portadas = {
  tienda: [
    { src: "/portadas/tienda-catalogo.webp", alt: "Catálogo de la tienda de Caravana en el celular", pie: "Ven todo con precio" },
    { src: "/portadas/tienda-producto.webp", alt: "Un teclado de $ 120.000 en la tienda de Caravana", pie: "Escogen" },
    { src: "/portadas/tienda-pedido.webp", alt: "El pedido armado en la tienda de Caravana, listo para enviarse por WhatsApp", pie: "Te mandan el pedido" },
  ],
  paginas: { pc: "/portafolio/capturas/danrodedm-pc.webp", celular: "/portafolio/capturas/danrodedm-cel.webp", alt: "La página de Danrodedm, vendedor de maquinaria en Bogotá" },
  empresas: [
    { src: "/portadas/empresa-inicio.webp", alt: "Inicio del sitio de Danrodedm" },
    { src: "/portadas/empresa-servicios.webp", alt: "Líneas de maquinaria en el sitio de Danrodedm" },
    { src: "/portadas/empresa-respaldo.webp", alt: "Respaldo y repuestos en el sitio de Danrodedm" },
  ],
  sistemas: { src: "/portadas/sistema-clientes.webp", alt: "Registro de clientes con estado, compras y total de cada uno", pie: "Registro de clientes en nuestro panel, con datos de ejemplo." },
};
