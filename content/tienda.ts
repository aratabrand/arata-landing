import type { Incluye } from "./servicios";

// /tienda-virtual — copy APROBADO (D-211) en docs/blueprint/10-estructura-y-textos.md §3.
// Oferta: docs/blueprint/09-oferta-y-mensaje.md. La landing /lp/catalogos NO usa este archivo.

/** Espacio que no se parte: el «$» nunca queda solo al final de una línea. */
const cop = (n: string) => `$\u00A0${n}`;
/** Precio fijo en pesos (D-210), con IVA incluido (confirmado por Sergio, D-212). */
export const PRECIO_TIENDA = { texto: cop("2.800.000"), arranque: cop("1.400.000"), numero: 2_800_000 };

export const tienda = {
  meta: {
    title: "Tienda virtual con pedidos por WhatsApp | Arata San",
    description: `Te hacemos tu tienda virtual en 5 días hábiles: catálogo con carrito, inventario y pedidos ordenados en tu WhatsApp. Desde ${PRECIO_TIENDA.texto}.`,
  },
  hero: {
    etiqueta: "Tienda virtual para negocios que venden por WhatsApp",
    titulo: "Te hacemos tu tienda virtual.",
    tituloSigue: "Los pedidos te llegan al WhatsApp.",
    texto:
      "Tus productos con precio, en un solo enlace. El cliente arma su pedido y te llega ordenado. Nosotros la montamos y te enseñamos a manejarla desde el celular.",
    datos: [
      { titulo: `Desde ${PRECIO_TIENDA.texto}`, texto: "IVA incluido, con el dominio y el hosting del primer año." },
      { titulo: "Pagas la mitad para arrancar", texto: `Arrancas con ${PRECIO_TIENDA.arranque} y pagas el resto cuando te la entregamos funcionando.` },
      { titulo: "Lista en 5 días hábiles", texto: "Te subimos los primeros 30 productos y te enseñamos a manejarla." },
    ],
    // Ilustración, no un pedido real: en pantalla dice «Ejemplo»
    pedido: {
      etiqueta: "Ejemplo",
      titulo: "Nuevo pedido",
      lineas: [
        { cantidad: "2", producto: "Cargador rápido" },
        { cantidad: "1", producto: "Audífonos inalámbricos" },
        { cantidad: "3", producto: "Cable tipo C" },
      ],
      entrega: "Lo recoge en el local",
      pie: "Te llega así a tu WhatsApp",
    },
  },
  problema: {
    titulo: "Vender por chat no debería quitarte todo el día",
    items: [
      { icono: "fotos", titulo: "Mandas foto por foto", texto: "Y respondes «¿precio?» todo el día." },
      { icono: "pedidos", titulo: "Los pedidos se pierden en el chat", texto: "Entre audios, fotos y mensajes, alguno se te pasa." },
      { icono: "ventas", titulo: "Si te demoras, compran en otro lado", texto: "Mientras le contestas a uno, otro se cansa de esperar." },
      { icono: "datos", titulo: "No sabes qué tienes ni qué se vende", texto: "Vendes lo que ya no hay y compras mercancía a ciegas." },
    ],
  },
  incluye: {
    titulo: "Todo lo que incluye tu tienda",
    items: [
      { icono: "carrito", titulo: "Catálogo con carrito", texto: "Tus clientes ven todo con precio, por categorías, y arman su pedido." },
      { icono: "pedido", titulo: "Pedido directo a tu WhatsApp", texto: "Te llega ordenado, con productos y cantidades." },
      { icono: "panelTienda", titulo: "Panel para tu tienda", texto: "Manejas productos y pedidos desde el celular." },
      { icono: "inventario", titulo: "Inventario", texto: "Sabes cuánto te queda de cada producto." },
      { icono: "accesos", titulo: "Un acceso para cada persona", texto: "Tú y tu equipo entran al panel, cada uno con su usuario." },
      { icono: "productos", titulo: "Tus primeros 30 productos", texto: "Los subimos nosotros. Tú nos mandas las fotos, los nombres y los precios." },
      { icono: "qr", titulo: "Código QR", texto: "Para tu local y tus empaques, listo para imprimir." },
      { icono: "kit", titulo: "Kit para compartirla", texto: "El mensaje para tu lista de difusión, el texto para tus estados y la frase para tu Instagram." },
      { icono: "google", titulo: "Lista para Google y la IA", texto: "Dejamos configurados Google y tu perfil de Google Business." },
      { icono: "dominio", titulo: "Dominio y hosting", texto: "El primer año va por nuestra cuenta." },
      { icono: "ajustes", titulo: "Ajustes y capacitación", texto: "2 rondas de ajustes, y te enseñamos a usar todo." },
    ] satisfies Incluye[],
  },
  comparacion: {
    titulo: "¿Por qué no usar una app gratis?",
    empiezas: {
      titulo: "Si apenas empiezas",
      texto: "Tienes pocos productos y vendes solo: usa el catálogo gratis de WhatsApp Business. Te va a servir.",
    },
    creces: {
      titulo: "Si ya tienes local, vendedores o mucha mercancía",
      texto: "Necesitas algo que trabaje como tú.",
    },
    columnas: ["Catálogo de WhatsApp", "App de catálogo", "Tienda con Arata San"],
    filas: [
      { que: "Quién la arma", valores: ["Tú", "Tú", "Nosotros"] },
      { que: "Dónde vive", valores: ["Dentro de WhatsApp", "En la plataforma de la app", "En tu propio dominio, a tu nombre"] },
      { que: "Se ajusta a cómo vendes", valores: ["No", "Hasta donde deje la app", "Sí, lo definimos contigo"] },
      { que: "Quién te ayuda", valores: ["Centro de ayuda", "El soporte de la app", "Nuestro equipo"] },
      { que: "Cuánto cuesta", valores: ["Gratis", "Gratis o una mensualidad", `Desde ${PRECIO_TIENDA.texto}, un solo pago en dos partes`] },
      { que: "Te conviene si", valores: ["Apenas empiezas", "Quieres armarla tú", "Quieres que quede lista sin armarla tú"] },
    ],
    nota: "Después del primer año renuevas el dominio y el hosting.",
    enlace: { texto: "¿Catálogo de WhatsApp o tienda propia?", href: "/guias/catalogo-de-whatsapp-o-tienda-virtual" },
  },
  casos: {
    eyebrow: "Casos reales",
    titulo: "Negocios que ya venden así",
    texto: "Caravana pasó de mandar fotos por WhatsApp a una tienda con inventario, pedidos y datos de venta.",
  },
  proceso: {
    titulo: "De tu WhatsApp a tu tienda, en 5 pasos",
    items: [
      { titulo: "Nos escribes o agendas", texto: "Nos cuentas qué vendes y cómo lo vendes hoy." },
      { titulo: "Te mandamos la propuesta", texto: "Después de la reunión, en 48 horas: qué incluye, precio y fecha de entrega." },
      { titulo: "Apruebas y arrancamos", texto: "Pagas la mitad y nos mandas tu logo y los datos de tus primeros 30 productos." },
      { titulo: "La montamos en 5 días hábiles", texto: "Te la mostramos y hacemos tus ajustes." },
      { titulo: "Hacemos un pedido de prueba contigo", texto: "Te llega a tu WhatsApp, te enseñamos a manejarla y pagas la otra mitad." },
    ],
  },
  precio: {
    antes: "Tu tienda virtual, desde",
    precio: PRECIO_TIENDA.texto,
    iva: "IVA incluido",
    texto: `Arrancas con ${PRECIO_TIENDA.arranque} y pagas el resto cuando te la entregamos funcionando. El precio exacto depende de cuántos productos tengas y de cómo vendas.`,
    garantias: [
      {
        tipo: "funcionando",
        titulo: "Te la dejamos funcionando",
        cifra: "",
        texto:
          "El día de la entrega hacemos contigo un pedido de prueba y te llega a tu WhatsApp. Si algo no funciona, lo arreglamos sin costo antes de cobrarte el segundo 50 %.",
      },
      {
        tipo: "velocidad",
        titulo: "Garantía de velocidad",
        cifra: "90+",
        texto: "Si tu tienda no saca 90 o más en velocidad móvil de Google, la seguimos ajustando gratis hasta lograrlo.",
      },
      {
        tipo: "mantenimiento",
        titulo: "Mantenimiento opcional",
        cifra: "15 %",
        texto: "15 % del valor del proyecto al mes, si quieres que nos encarguemos del soporte.",
      },
    ],
  },
  faq: {
    titulo: "Preguntas frecuentes",
    items: [
      {
        p: "¿Cuánto cuesta una tienda virtual?",
        r: `Con nosotros, desde ${PRECIO_TIENDA.texto}, IVA incluido. Depende de cuántos productos tengas y de si necesitas algo a tu medida. Te damos el precio exacto en la propuesta.`,
        enlace: { texto: "Compara los precios en Colombia", href: "/guias/cuanto-cuesta-una-tienda-virtual" },
      },
      { p: "¿Mis clientes pueden pagar en línea?", r: "Sí, se puede. La tienda viene con pedidos por WhatsApp y cobras como siempre. Si quieres recibir pagos en línea, lo vemos en la reunión y va en tu propuesta." },
      { p: "¿Me cobran comisión por venta?", r: "Nosotros no. El pedido te llega directo a tu WhatsApp y le cobras tú a tu cliente." },
      { p: "¿Necesito saber de tecnología?", r: "No. Te la entregamos funcionando y te enseñamos a manejarla desde el celular." },
      { p: "¿De verdad está en 5 días?", r: "Sí, 5 días hábiles desde que apruebas la propuesta y nos mandas tu logo y los datos de tus primeros 30 productos." },
      { p: "¿Cuántos productos caben?", r: "Más de 100, organizados por categorías." },
      { p: "¿Quién sube los productos?", r: "Los primeros 30, nosotros. Los demás, tú desde tu panel. Te enseñamos en la capacitación." },
      { p: "¿Sirve si vendo al detal y por mayor?", r: "Sí. Si necesitas pedidos y precios aparte para mayoristas, como en Ipol, lo hacemos a tu medida y va en la propuesta." },
      { p: "¿Hay que pagar algo cada mes?", r: "No es obligatorio. El primer año, el dominio y el hosting van por nuestra cuenta; después los renuevas. El mantenimiento es opcional." },
      { p: "¿Trabajan fuera de Bogotá?", r: "Sí, en toda Colombia y también afuera. La reunión y las entregas son en línea." },
    ],
  },
  cta: {
    titulo: "Cuéntanos qué vendes y te decimos cómo quedaría tu tienda.",
    texto: "Tomamos 4 proyectos nuevos al mes, uno por semana.",
  },
};
