// Imagen y pieza de cada tarjeta de «Lo que incluye» (D-221). El título y el texto salen del contenido de cada página;
// aquí solo se dice qué se ve, según el `icono` del punto.
//
// De dónde sale cada imagen (public/tarjetas/):
// - celular-* y portatil-*: capturas reales de las tiendas y páginas que hicimos.
// - vidrio-*: objetos 3D propios.
// - el resto: escenas de ambiente hechas con IA, sin caras. Nunca se presentan como clientes, equipo ni testimonio.
// Los datos de las piezas son inventados para el ejemplo: la nota debajo del carrusel lo dice.

export type Pieza =
  | { tipo: "lista"; titulo: string; estado?: string; filas: [string, string][]; pie?: string }
  | { tipo: "chat"; mensajes: { texto: string; mio?: boolean }[] }
  | { tipo: "etapas"; titulo: string; etapas: string[]; actual: number }
  | { tipo: "url"; url: string }
  | { tipo: "cifra"; cifra: string; texto: string }
  | { tipo: "google"; url: string; titulo: string; texto: string }
  | { tipo: "qr"; texto: string }
  | { tipo: "campos"; campos: [string, string][]; boton: string };

export type Visual = {
  src: string;
  /** Vacío si la imagen solo ambienta. */
  alt?: string;
  /** Tarjeta el doble de ancha (como las de Morse). */
  ancha?: boolean;
  foco?: string;
  pieza?: Pieza;
};

const f = (n: string) => `/tarjetas/${n}.webp`;
const cop = (n: string) => `$\u00A0${n}`;

const google = (titulo: string, texto: string): Visual => ({
  src: f("vidrio-lente"),
  pieza: { tipo: "google", url: "tunegocio.com", titulo, texto },
});
const dominio: Visual = { src: f("vidrio-anillos"), pieza: { tipo: "url", url: "tunegocio.com" } };
const velocidad: Visual = { src: f("vidrio-barras"), pieza: { tipo: "cifra", cifra: "90+", texto: "en la medición de Google" } };
const ajustes: Visual = { src: f("bosquejo"), foco: "50% 40%" };
const capacitacion: Visual = { src: f("capacitacion"), foco: "50% 70%" };
const celular: Visual = { src: f("celular-danrodedm"), alt: "La página de Danrodedm abierta en un celular", ancha: true, foco: "50% 0%" };

export const tarjetas: Record<"tienda" | "paginas" | "empresas" | "sistemas", Record<string, Visual>> = {
  tienda: {
    carrito: { src: f("celular-caravana"), alt: "La tienda de Caravana abierta en un celular", ancha: true, foco: "50% 0%" },
    pedido: {
      src: f("local"),
      pieza: { tipo: "chat", mensajes: [{ texto: "Hola, quiero pedir 2 cargadores rápidos y 3 cables tipo C. Los recojo en el local." }, { texto: "Listo, ya te los separo.", mio: true }] },
    },
    panelTienda: {
      src: f("celular-ipol"),
      alt: "La tienda de Ipol abierta en un celular",
      ancha: true,
      foco: "50% 0%",
      pieza: { tipo: "etapas", titulo: "Pedido de la web", etapas: ["Nuevo", "Empacado", "Entregado"], actual: 1 },
    },
    inventario: { src: f("bodega"), pieza: { tipo: "lista", titulo: "Inventario", filas: [["Cable tipo C", "48"], ["Cargador rápido", "12"], ["Audífonos", "3"]] } },
    accesos: { src: f("tienda"), foco: "50% 60%", pieza: { tipo: "lista", titulo: "Quién entra al panel", filas: [["Tú", "Todo"], ["Bodega", "Inventario"], ["Ventas", "Pedidos"]] } },
    productos: { src: f("producto"), pieza: { tipo: "lista", titulo: "Producto nuevo", estado: "Subido", filas: [["Audífonos inalámbricos", cop("89.000")]] } },
    qr: { src: f("empaque"), foco: "50% 70%", pieza: { tipo: "qr", texto: "Escanéalo: lleva a esta página" } },
    kit: { src: f("cafe"), pieza: { tipo: "chat", mensajes: [{ texto: "Ya tenemos tienda. Mira todo con precio aquí:", mio: true }, { texto: "tutienda.com", mio: true }] } },
    google: google("Tu Negocio · Tienda virtual", "Mira los productos con precio y haz tu pedido."),
    dominio,
    ajustes,
  },
  paginas: {
    secciones: { src: f("vidrio-planchas") },
    whatsapp: { src: f("cafe"), pieza: { tipo: "chat", mensajes: [{ texto: "Hola, vi tu página. ¿Me cotizas?" }, { texto: "Claro, ¿qué necesitas?", mio: true }] } },
    celular,
    velocidad,
    google: google("Tu Negocio en Bogotá", "Qué hacemos, trabajos y cómo contactarnos."),
    dominio,
    ajustes: { ...ajustes, ancha: true },
    capacitacion,
  },
  empresas: {
    servicios: { src: f("portatil-danrodedm"), alt: "El sitio de Danrodedm abierto en un computador portátil", ancha: true },
    paginas: { src: f("oficina"), pieza: { tipo: "url", url: "tuempresa.com/nosotros" } },
    contacto: { src: f("cafe"), pieza: { tipo: "campos", campos: [["Nombre", "Laura"], ["Servicio", "Mantenimiento"]], boton: "Enviar" } },
    blog: { src: f("escribir"), foco: "40% 60%", pieza: { tipo: "lista", titulo: "Entrada nueva", estado: "Publicada", filas: [["Cómo escoger tu proveedor", ""]] } },
    panel: { src: f("vidrio-cubos"), pieza: { tipo: "campos", campos: [["Título", "Lo que hacemos"], ["Botón", "Pide tu cotización"]], boton: "Publicar" } },
    celular,
    velocidad,
    google: google("Tu Empresa · Servicios", "Conoce cada servicio y pide tu cotización."),
    dominio: { src: f("vidrio-anillos"), pieza: { tipo: "url", url: "tuempresa.com" } },
    ajustes,
    capacitacion,
  },
  sistemas: {
    inventario: { src: f("bodega"), ancha: true, foco: "50% 60%", pieza: { tipo: "lista", titulo: "Un solo inventario", filas: [["Local", "26"], ["Tienda en línea", "26"]], pie: "Se vende en uno y baja en los dos" } },
    reservas: { src: f("barbero-cita"), foco: "46% 50%", pieza: { tipo: "lista", titulo: "Cita apartada", estado: "Sábado", filas: [["Corte", "10:00 a. m."]] } },
    menu: { src: f("carta"), pieza: { tipo: "lista", titulo: "Tu carta", filas: [["Pasta de la casa", cop("32.000")], ["Lomo al carbón", cop("48.000")]] } },
    clientes: { src: f("tienda"), foco: "50% 60%", pieza: { tipo: "lista", titulo: "Laura M.", estado: "Vuelve seguido", filas: [["Compras", "5"], ["Última", "Hace 6 días"]] } },
    mayor: { src: f("mayor"), ancha: true, foco: "50% 70%", pieza: { tipo: "lista", titulo: "Pedido por mayor", filas: [["100 × Cable C", "Precio mayorista"]] } },
    otros: { src: f("vidrio-cubos") },
  },
};

export const notaTarjetas = "Fotos y datos de ejemplo. Las pantallas de tiendas y páginas son de clientes reales.";

/** Foto de cada enlace de «Sigue por aquí» en las guías (D-237). Las de los casos son la tienda real; el resto, ambiente. */
export const fotosEnlaces: Record<string, { src: string; foco?: string }> = {
  "/paginas-web": { src: f("portatil-danrodedm") },
  "/paginas-web-empresas": { src: f("oficina"), foco: "50% 100%" },
  "/tienda-virtual": { src: f("celular-ipol") },
  "/sistemas-a-medida": { src: f("tienda"), foco: "50% 75%" },
  "/portafolio/ipol": { src: "/portafolio/capturas/ipol-2.webp", foco: "86% 0%" },
  "/portafolio/caravana": { src: "/portafolio/capturas/caravana-1.webp", foco: "4% 0%" },
  "/guias/cuanto-cuesta-una-pagina-web": { src: f("bosquejo"), foco: "50% 60%" },
  "/guias/cuanto-cuesta-una-tienda-virtual": { src: f("empaque"), foco: "50% 100%" },
  "/guias/catalogo-de-whatsapp-o-tienda-virtual": { src: f("cafe"), foco: "50% 100%" },
};
