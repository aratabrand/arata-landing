// Copy del Inicio v2 — aprobado en docs/blueprint/03-copy.md (D-038 a D-043).
// Para cambiar un texto, se cambia aquí (y en 03-copy.md), no en los componentes.

import { site } from "@/lib/site";

export const AGENDAR = "/agendar";
// Inicio del sitio (lanzado, D-091). /v2 redirige aquí.
export const INICIO = "/";
export const PRECIOS = `${INICIO}#precios`;

/** Título y descripción del Inicio para Google (los lee la página y el panel "Mi sitio"). */
export const seoInicio = {
  titulo: "Arata San · Tu página lista en 5 días, hecha para vender desde el celular",
  descripcion:
    "Diseñamos páginas, catálogos y sistemas para negocios que quieren clientes por internet. Listos en 5 días hábiles, desde $ 1.400.000, con garantía de velocidad de 90 o más en Google.",
};

export const hero = {
  badge: "Tomamos 4 proyectos nuevos al mes",
  titulo: "Tu página lista en 5 días.",
  tituloSigue: "Hecha para vender desde el celular.",
  subtitulo:
    "Diseñamos páginas, catálogos y sistemas para negocios que quieren clientes por internet. Rápidos, fáciles de encontrar en Google y con garantía de velocidad.",
  ctaPrincipal: "Agenda tu reunión gratis",
  ctaSecundario: "Ver trabajos",
  pruebas: [
    { valor: 5, sufijo: " días", texto: "hábiles para entregar" },
    { valor: 90, sufijo: "+", texto: "en velocidad de Google, garantizado" },
    { valor: 4, sufijo: "", texto: "negocios ya trabajando con lo que hicimos" },
  ],
};

export const prueba = {
  titulo: "Han confiado en nosotros",
  // D-094: logos reales que entregó Sergio. Boost Your Menu no va en la franja (D-100).
  // ancho/alto = proporción del SVG (para reservar el espacio y que no salte nada).
  logos: [
    { nombre: "Ipol", src: "/logos/ipol.svg", ancho: 384, alto: 160 },
    { nombre: "Caravana", src: "/logos/caravana.svg", ancho: 794, alto: 220 },
    { nombre: "Danrodedm", src: "/logos/danrodedm.svg", ancho: 850, alto: 195 },
  ],
};

export const problema = {
  titulo: "¿Tu negocio vive en el chat?",
  // Tarjetas (D-066). Copy aprobado (D-100).
  items: [
    { icono: "fotos", titulo: "Fotos sin fin", texto: "Mandas fotos por WhatsApp y el cliente se pierde en la galería." },
    { icono: "lenta", titulo: "Página lenta", texto: "Tu página se demora en abrir en el celular y la gente se sale." },
    { icono: "pdf", titulo: "PDF que nadie lee", texto: "Tienes fichas técnicas o PDF que nadie lee." },
    { icono: "google", titulo: "Invisible en Google", texto: "Nadie te encuentra en Google." },
    { icono: "datos", titulo: "Sin datos", texto: "No sabes cuánto tienes en inventario ni qué te compran." },
  ],
  cierre: "Todo esto tiene arreglo, y no tarda meses.",
};

export const servicios = {
  titulo: "Dos formas de ayudarte",
  items: [
    {
      titulo: "Sitios y páginas",
      texto:
        "Una página clara, rápida y hecha para el celular, que lleva a la gente a escribirte o a agendar. O un sitio corporativo con contacto, burbuja de WhatsApp o formulario, blog y panel.",
      etiqueta: "Página desde $ 1.400.000 · Sitio corporativo desde $ 2.450.000",
      boton: "Ver sitios y páginas",
      href: "/paginas-web",
    },
    {
      titulo: "Catálogos y sistemas a medida",
      texto:
        "Tu catálogo con carrito, inventario y pedidos que te llegan por WhatsApp. O un sistema hecho para tu negocio: reservas, menús digitales o registro de clientes (CRM).",
      etiqueta: "Tienda por WhatsApp en 5 Días · desde $ 2.800.000",
      boton: "Ver tienda virtual",
      href: "/tienda-virtual",
    },
  ],
  // Bento de diagramas vivos (D-065). Textos tomados del copy aprobado;
  // `datos`: copy aprobado (D-100).
  bento: {
    catalogo: {
      etiqueta: "Catálogos y sistemas a medida · desde $ 2.800.000",
      titulo: "Tienda por WhatsApp en 5 Días",
      texto:
        "Catálogo con carrito, inventario y un panel para manejar tu negocio desde el celular. El pedido te llega ordenado a tu WhatsApp.",
      boton: "Ver tienda virtual",
      href: "/tienda-virtual",
    },
    sistema: {
      etiqueta: "Sistema a medida · lo cotizamos contigo",
      titulo: "Tu Negocio en Orden",
      texto: "Reservas, menú digital o registro de clientes (CRM), hecho para cómo trabaja tu negocio.",
    },
    paginas: {
      etiqueta: "Página Lista en 5 Días · desde $ 1.400.000",
      titulo: "Sitios y páginas",
      texto:
        "Una página clara, rápida y hecha para el celular, que lleva a la gente a escribirte o a agendar.",
      boton: "Ver sitios y páginas",
      href: "/paginas-web",
      conexiones: ["Google", "Google Business", "IA", "WhatsApp"],
    },
    datos: {
      etiqueta: "En tu panel",
      titulo: "Tus datos, a la vista",
      texto: "Mira cómo van tus ventas y qué te compran, desde el celular.",
      // Valores ilustrativos (la gráfica dice "EJEMPLO"): no son datos de un cliente.
      valores: [12, 15, 13, 18, 17, 22, 21, 26, 25, 30, 33, 38],
    },
  },
};

export const portafolio = {
  titulo: "Trabajos reales, negocios reales",
  boton: "Ver todo el portafolio",
};

// Velocidad real del sitio v2 publicado (D-093): Lighthouse móvil sobre www.aratasan.com,
// 9 nov 2026 (Inicio 95–96 en celular, 100 en computador). Se muestra la nota más baja.
export const velocidad = {
  escritorio: 100,
  celular: 95,
  fuente: "Medido con Google Lighthouse · nov 2026",
  titulo: "Así de rápido es nuestro sitio",
  nota: "Lo mismo que te garantizamos:",
  notaFuerte: "90 o más",
  notaFin: "en tu página.",
};

export const pasos = {
  titulo: "De la reunión a tu página en 5 días hábiles",
  items: [
    { titulo: "Agendas una reunión", texto: "30 minutos. Nos cuentas tu negocio y qué necesitas." },
    { titulo: "Te mandamos la propuesta", texto: "En 48 horas: paquete, precio y fecha de entrega." },
    { titulo: "Apruebas y arrancamos", texto: "Nos mandas tus textos, tu logo y tus fotos." },
    { titulo: "Te entregamos en 5 días hábiles", texto: "Tu página o tu catálogo publicado y funcionando." },
    { titulo: "Te enseñamos a usarlo", texto: "Capacitación incluida." },
  ],
};

export type Paquete = {
  nombre: string;
  precio: string;
  nota?: string;
  incluye: string[];
  adicional?: string;
  boton: string;
  recomendado?: boolean;
  /** D-175: el paquete cotizado no va como tarjeta sino como banner debajo de las 3 columnas. */
  banner?: boolean;
  /** Ícono SVG propio del paquete (nació en D-150, archivada; components/v2/IconosMarca.tsx). */
  icono?: "capas" | "tienda" | "sistema" | "edificio";
};

export const precios = {
  titulo: "Precios claros, sin sorpresas",
  paquetes: [
    {
      nombre: "Página Lista en 5 Días",
      icono: "capas",
      precio: "Desde $ 1.400.000",
      incluye: [
        "5 secciones",
        "Diseño hecho primero para el celular",
        "Velocidad de 90 o más en Google, garantizada",
        "Lista para que te encuentren en Google, Google Business y la IA",
        "Dominio y hosting el primer año",
        "2 rondas de ajustes",
        "Capacitación para que la manejes tú",
        "Entrega en 5 días hábiles",
      ],
      adicional:
        "Adicional: panel para editar tu página y ver las métricas de tu negocio (se cotiza aparte).",
      boton: "Agenda tu reunión",
    },
    {
      // D-175: sitio corporativo con panel básico
      nombre: "Sitio Corporativo con Panel",
      icono: "edificio",
      precio: "Desde $ 2.450.000",
      incluye: [
        "Inicio, Sobre nosotros y Contacto",
        "Una página por cada servicio",
        "Burbuja de WhatsApp o formulario de contacto",
        "Blog básico para publicar noticias y artículos",
        "Panel básico para cambiar textos y subir entradas al blog",
        "Diseño hecho primero para el celular",
        "Velocidad de 90 o más en Google, garantizada",
        "Lista para que te encuentren en Google, Google Business y la IA",
        "Dominio y hosting el primer año",
        "2 rondas de ajustes",
        "Capacitación para que lo manejes tú",
      ],
      boton: "Agenda tu reunión",
    },
    {
      nombre: "Tienda por WhatsApp en 5 Días",
      icono: "tienda",
      precio: "Desde $ 2.800.000",
      nota: "El precio depende del tamaño de tu tienda",
      incluye: [
        "Catálogo con carrito de compras",
        "El pedido te llega ordenado a tu WhatsApp",
        "Panel para manejar tu tienda",
        "Inventario",
        "Velocidad de 90 o más en Google, garantizada",
        "Lista para Google, Google Business y la IA",
        "Dominio y hosting el primer año",
        "2 rondas de ajustes",
        "Capacitación",
        "Entrega en 5 días hábiles",
      ],
      boton: "Agenda tu reunión",
    },
    {
      nombre: "Tu Negocio en Orden",
      icono: "sistema",
      precio: "Lo cotizamos contigo",
      banner: true,
      incluye: [
        "Sistema de reservas, menú digital, registro de clientes (CRM) o lo que tu negocio necesite",
        "Diseñado a la medida de cómo trabajas",
        "Capacitación",
      ],
      boton: "Cuéntanos tu idea",
    },
  ] satisfies Paquete[],
  garantia:
    "Si tu página no saca 90 o más en velocidad móvil de Google, la seguimos ajustando gratis hasta lograrlo.",
  pago: "Paga por partes: 50 % para arrancar y 50 % cuando te entregamos.",
  // Tarjetas glass (D-068): mismo copy aprobado, separado en título y texto.
  aseguramientos: [
    {
      tipo: "velocidad",
      titulo: "Garantía de velocidad",
      cifra: "90+",
      texto:
        "Si tu página no saca 90 o más en velocidad móvil de Google, la seguimos ajustando gratis hasta lograrlo.",
    },
    { tipo: "pago", titulo: "Paga por partes", cifra: "50/50", texto: "50 % para arrancar y 50 % cuando te entregamos." },
    { tipo: "mantenimiento", titulo: "Mantenimiento opcional", cifra: "15 %", texto: "15 % del valor de tu proyecto al mes." },
  ],
  mantenimiento: "Mantenimiento opcional: 15 % del valor de tu proyecto al mes.",
  ayuda: "¿No sabes cuál necesitas?",
  ayudaCta: "Agenda y te decimos en 30 minutos.",
};

export const faq = {
  titulo: "Preguntas frecuentes",
  subtitulo: "Lo que casi todos nos preguntan antes de agendar.",
  items: [
    {
      p: "¿De verdad está lista en 5 días?",
      r: "Sí. Son 5 días hábiles desde que apruebas la propuesta y nos mandas tus textos, tu logo y tus fotos.",
    },
    {
      p: "¿Qué tengo que tener listo?",
      r: "Tus textos, tu logo y fotos de tu negocio o de tus productos.",
    },
    {
      p: "¿Por qué el precio dice “desde”?",
      r: "Porque depende del tamaño. La página incluye 5 secciones; la tienda depende de cuántos productos y categorías tengas. En la reunión te damos el precio exacto.",
    },
    {
      p: "¿Qué significa la garantía de velocidad?",
      r: "Medimos tu página en celular con la herramienta de Google (PageSpeed). Si no saca 90 o más, la seguimos ajustando sin costo hasta que lo logre.",
    },
    {
      p: "¿Qué pasa después de la entrega?",
      r: "Te enseñamos a usar todo. Si quieres que sigamos cuidando tu página, tienes el mantenimiento opcional: 15 % del valor del proyecto al mes.",
    },
    {
      p: "¿Trabajan con negocios fuera de Colombia?",
      r: "Sí. Por ejemplo, hicimos la landing de Boost Your Menu, en New Jersey.",
    },
    {
      p: "¿Por qué solo 4 proyectos al mes?",
      r: "Porque tomamos uno por semana y así cumplimos los 5 días sin bajar la calidad.",
    },
    {
      p: "¿Puedo pagar por partes?",
      r: "Sí. Pagas el 50 % para arrancar y el otro 50 % cuando te entregamos.",
    },
    {
      p: "¿La reunión tiene costo?",
      r: "No. Son 30 minutos y sales con el paquete y el precio para tu caso.",
    },
  ],
};

export const ctaFinal = {
  titulo: "Este mes tomamos 4 proyectos nuevos.",
  texto: "Agenda tu reunión y separa tu cupo. En 30 minutos sabes qué necesitas y cuánto cuesta.",
  boton: "Agendar reunión",
  nota: "30 minutos, sin costo",
};

export const footer = {
  frase: "Páginas, catálogos y sistemas para negocios que quieren clientes por internet.",
  columnas: [
    {
      titulo: "Servicios",
      links: [
        { label: "Tienda virtual", href: "/tienda-virtual" },
        { label: "Páginas web", href: "/paginas-web" },
        { label: "Páginas para empresas", href: "/paginas-web-empresas" },
        { label: "Sistemas a la medida", href: "/sistemas-a-medida" },
        { label: "Precios", href: PRECIOS },
      ],
    },
    {
      titulo: "Arata San",
      links: [
        { label: "Portafolio", href: "/portafolio" },
        { label: "Agendar reunión", href: AGENDAR },
        { label: "Auditoría gratis", href: AGENDAR },
      ],
    },
    {
      titulo: "Contacto",
      links: [
        { label: "WhatsApp", href: site.whatsapp },
        { label: "Instagram", href: site.instagram },
      ],
    },
    {
      titulo: "Legal",
      links: [{ label: "Política de datos", href: "/privacidad" }],
    },
  ],
  cierre: "Bogotá, Colombia",
};

export const menu = {
  servicios: [
    {
      // D-211: una página por servicio
      titulo: "Tienda virtual",
      texto: "Con carrito, inventario y pedidos a tu WhatsApp.",
      href: "/tienda-virtual",
    },
    {
      titulo: "Páginas web",
      texto: "Rápidas, hechas para el celular y conectadas a tu WhatsApp.",
      href: "/paginas-web",
    },
    {
      titulo: "Sistemas a la medida",
      texto: "Inventario, reservas, menú digital o clientes.",
      href: "/sistemas-a-medida",
    },
    // D-207: el Portafolio ya no va dentro de Servicios; queda solo como opción del menú
  ],
  links: [
    { label: "Portafolio", href: "/portafolio" },
    { label: "Precios", href: PRECIOS },
  ],
  cta: "Agendar reunión",
};
