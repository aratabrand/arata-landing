// Contenido de /lp/catalogos. Las páginas de servicio tienen su archivo: tienda.ts, paginas-web.ts, empresas.ts, sistemas.ts.
// Copy APROBADO en docs/blueprint/03-copy.md (D-049, D-050, D-051). Para cambiar un
// texto, se cambia aquí y en 03-copy.md, no en los componentes.

export type Incluye = { icono: string; titulo: string; texto: string };

/* ── Catálogos y sistemas a medida — solo la usa /lp/catalogos (D-211) ─────────────── */
export const catalogos = {
  meta: {
    title: "Catálogos y sistemas a medida · Tienda por WhatsApp en 5 días · Arata San",
    description:
      "Catálogo con carrito, inventario y un panel para manejar tu negocio desde el celular. Los pedidos te llegan al WhatsApp. Desde $\u00A02.800.000, en 5 días hábiles.",
  },
  hero: {
    etiqueta: "Tienda por WhatsApp en 5 Días",
    titulo: "Tu tienda lista en 5 días. Los pedidos te llegan al WhatsApp.",
    texto: "Catálogo con carrito, inventario y un panel para manejar tu negocio desde el celular. Desde $\u00A02.800.000.",
    cta: "Agenda tu reunión gratis",
    ctaSecundario: "Ver trabajos",
    casos: ["caravana", "ipol"],
  },
  problema: {
    titulo: "Si vendes por WhatsApp, esto te suena",
    items: [
      { icono: "fotos", texto: "Mandas fotos y más fotos, y el cliente se pierde en la galería." },
      { icono: "pedidos", texto: "Los pedidos llegan desordenados y alguno se te pierde." },
      { icono: "datos", texto: "No sabes cuánto te queda en inventario." },
      { icono: "ventas", texto: "No sabes qué es lo que más te compran." },
    ],
  },
  tienda: {
    // D-200: el título y la lista vuelven como bento con ilustraciones, antes del video de Caravana
    // (D-129 los había quitado). La franja de precio sigue debajo del video.
    titulo: "Tu catálogo, listo para vender",
    items: [
      { icono: "carrito", titulo: "Catálogo con carrito", texto: "Tus clientes ven tus productos ordenados por categoría y arman su pedido." },
      { icono: "pedido", titulo: "Pedido directo a tu WhatsApp", texto: "El pedido te llega ordenado, con productos y cantidades." },
      { icono: "panelTienda", titulo: "Panel para tu tienda", texto: "Manejas tus productos y tus pedidos desde el celular." },
      { icono: "inventario", titulo: "Inventario", texto: "Sabes cuánto tienes de cada producto." },
      // D-229: lo mismo que ya incluye la tienda en el sitio (D-210), con el texto de content/tienda.ts
      { icono: "accesos", titulo: "Un acceso para cada persona", texto: "Tú y tu equipo entran al panel, cada uno con su usuario." },
      { icono: "productos", titulo: "Tus primeros 30 productos", texto: "Los subimos nosotros. Tú nos mandas las fotos, los nombres y los precios." },
      { icono: "qr", titulo: "Código QR", texto: "Para tu local y tus empaques, listo para imprimir." },
      { icono: "kit", titulo: "Kit para compartirla", texto: "El mensaje para tu lista de difusión, el texto para tus estados y la frase para tu Instagram." },
      { icono: "velocidad", titulo: "Velocidad garantizada", texto: "90 o más en la medición de Google, o la seguimos ajustando gratis." },
      { icono: "google", titulo: "Lista para Google y la IA", texto: "Configuración para Google, Google Business y la IA." },
      { icono: "dominio", titulo: "Dominio y hosting", texto: "El primer año va por nuestra cuenta." },
      { icono: "ajustes", titulo: "2 rondas de ajustes", texto: "Para que quede como la quieres." },
      { icono: "capacitacion", titulo: "Capacitación", texto: "Te enseñamos a usar todo, también a subir tus productos." },
      { icono: "entrega", titulo: "Entrega en 5 días hábiles", texto: "Desde que apruebas la propuesta y nos mandas tu logo y los datos de tus primeros 30 productos." },
    ] satisfies Incluye[],
    precio: "Desde $\u00A02.800.000",
    precioNota: "el precio depende del tamaño de tu tienda.",
    pago: "Paga por partes: 50 % para arrancar y 50 % al entregar.",
    boton: "Agenda tu reunión gratis",
  },
  sistema: {
    etiqueta: "Tu Negocio en Orden",
    titulo: "¿Necesitas algo más a tu medida?",
    intro: "Hacemos sistemas para cómo trabaja tu negocio:",
    items: [
      { titulo: "Reservas", texto: "tus clientes apartan su cita o su mesa solos." },
      { titulo: "Menú digital", texto: "tu carta en el celular de tus clientes." },
      { titulo: "Registro de clientes (CRM)", texto: "quién te compra, cuándo y qué." },
      { titulo: "O lo que tu negocio necesite", texto: "" },
    ],
    cierreFuerte: "Lo cotizamos contigo.",
    cierre: "En la reunión vemos qué necesitas y en 48 horas te mandamos la propuesta con precio y plazo.",
    boton: "Cuéntanos tu idea",
  },
  casos: {
    titulo: "Negocios que ya se organizaron",
    boton: "Ver todo el portafolio",
    items: [
      { slug: "caravana", frase: "De la galería de fotos a una tienda con inventario, pedidos, datos de venta y su equipo dentro del panel." },
      { slug: "ipol", frase: "Una tienda en línea y un panel con un solo inventario para el local y la web." },
      { slug: "danrodedm", frase: "De PDF interminables a un catálogo de maquinaria organizado por línea." },
    ],
  },
  proceso: {
    titulo: "Cómo trabajamos",
    items: [
      { titulo: "Agendas una reunión", texto: "30 minutos. Nos cuentas cómo vendes hoy." },
      { titulo: "Te mandamos la propuesta", texto: "En 48 horas: paquete, precio y fecha de entrega." },
      { titulo: "Apruebas y arrancamos", texto: "Pagas la mitad y nos mandas tu logo y los datos de tus primeros 30 productos." },
      { titulo: "Te entregamos", texto: "Tu tienda en 5 días hábiles. Si es un sistema a medida, en el plazo de la propuesta." },
      { titulo: "Te enseñamos a usarlo", texto: "Capacitación incluida." },
    ],
  },
  faq: {
    titulo: "Preguntas frecuentes",
    items: [
      { p: "¿Cómo me llegan los pedidos?", r: "El cliente arma su pedido en el catálogo y te llega ordenado a tu WhatsApp, con productos y cantidades." },
      { p: "¿Puedo manejar el inventario yo mismo?", r: "Sí, desde tu panel, también en el celular." },
      { p: "¿Por qué el precio dice “desde”?", r: "Porque depende de cuántos productos y categorías tengas. En la reunión te damos el precio exacto." },
      { p: "¿Qué es “Tu Negocio en Orden”?", r: "Un sistema hecho para cómo trabaja tu negocio: reservas, menú digital, registro de clientes (CRM) u otro. Lo cotizamos contigo." },
      { p: "¿Puedo pagar por partes?", r: "Sí: 50 % para arrancar y 50 % cuando te entregamos." },
      { p: "¿Quién sube los productos?", r: "Los primeros 30, nosotros. Los demás, tú desde tu panel. Te enseñamos en la capacitación." },
      { p: "¿Mis clientes pueden pagar en línea?", r: "Sí, se puede. La tienda viene con pedidos por WhatsApp y cobras como siempre. Si quieres recibir pagos en línea, lo vemos en la reunión y va en tu propuesta." },
      // ◻ "¿Cuántos productos caben?" se agrega cuando Sergio confirme el límite (03-copy.md).
    ],
  },
  cta: {
    titulo: "Ordena tu negocio este mes.",
    texto: "Tomamos 4 proyectos nuevos al mes. Agenda y te decimos en 30 minutos qué necesitas y cuánto cuesta.",
    boton: "Agendar reunión",
    nota: "30 minutos, sin costo",
    href: "/agendar?tipo=catalogo",
  },
};
