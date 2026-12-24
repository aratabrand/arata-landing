// Copy del Inicio (D-221): enfoque «agencia de diseño web y desarrollo de aplicaciones», pedido por Sergio.
// Por aprobar en docs/blueprint/10-estructura-y-textos.md §3H (el anterior, D-212, está en §3C).
// Para cambiar un texto, se cambia aquí (y en ese documento), no en los componentes.

import { site } from "@/lib/site";
import { AGENDAR_REUNION, COTIZAR, enlaceWhatsapp, type PaginaWhatsapp } from "@/lib/whatsapp";

export const AGENDAR = "/agendar";
/** Agendar con la auditoría ya elegida. */
export const AUDITORIA = `${AGENDAR}?tipo=auditoria`;
// Inicio del sitio (lanzado, D-091). /v2 redirige aquí.
export const INICIO = "/";
export const PRECIOS = `${INICIO}#precios`;

/** Espacio que no se parte: el «$» nunca queda solo al final de una línea. */
const cop = (n: string) => `$\u00A0${n}`;

/** Título y descripción del Inicio para Google (los lee la página y el panel "Mi sitio"). */
export const seoInicio = {
  titulo: "Agencia de diseño web y aplicaciones en Bogotá | Arata San",
  descripcion:
    "Hacemos páginas web, tiendas virtuales y aplicaciones a la medida para negocios. Páginas listas en 5 días hábiles, con precios en pesos y garantía.",
};

/** Botones de la portada y del menú: los mismos que edita el panel en "Mi sitio" (D-117). */
export const botonesInicio = {
  principal: { texto: COTIZAR, enlace: enlaceWhatsapp("inicio") },
  secundario: { texto: AGENDAR_REUNION, enlace: AGENDAR },
  menu: { texto: COTIZAR, enlace: enlaceWhatsapp("inicio") },
};

export const hero = {
  titulo: "Páginas web y aplicaciones",
  tituloSigue: "hechas para tu negocio.",
  subtitulo:
    "Somos una agencia de diseño web y desarrollo de aplicaciones en Bogotá. Hacemos la página, la tienda o el sistema que necesitas, pensado primero para el celular.",
  // Tarjeta debajo de los botones (D-223): los mismos datos de siempre, con su explicación
  datos: [
    { titulo: `Páginas desde ${cop("1.400.000")}`, texto: "IVA incluido, lista en 5 días hábiles y con el dominio y el hosting del primer año." },
    { titulo: `Tiendas desde ${cop("2.800.000")}`, texto: "IVA incluido, lista en 5 días hábiles y con tus primeros 30 productos subidos." },
    { titulo: "Pagas la mitad al entregar", texto: "Arrancas con el 50 % y pagas el resto cuando te la entregamos funcionando." },
    { titulo: "4 proyectos nuevos al mes", texto: "Tomamos uno por semana, para dedicarle tiempo a cada uno." },
  ],
  pruebas: [
    // D-222: compromisos que cumplimos con todos, no cuántos clientes tenemos
    { valor: 48, sufijo: " horas", texto: "después de la reunión, tu propuesta con precio y fecha" },
    { valor: 5, sufijo: " días", texto: "hábiles para entregar tu página o tienda" },
    { valor: 90, sufijo: "+", texto: "en velocidad de Google, garantizado" },
    { valor: 1, sufijo: " año", texto: "de dominio y hosting incluido" },
  ],
};

export const prueba = {
  titulo: "Han confiado en nosotros",
  // D-094: logos reales que entregó Sergio.
  // ancho/alto = proporción del SVG (para reservar el espacio y que no salte nada).
  logos: [
    { nombre: "Ipol", src: "/logos/ipol.svg", ancho: 384, alto: 160 },
    { nombre: "Caravana", src: "/logos/caravana.svg", ancho: 794, alto: 220 },
    { nombre: "Danrodedm", src: "/logos/danrodedm.svg", ancho: 850, alto: 195 },
  ],
};

export const problema = {
  titulo: "¿Te suena alguna de estas?",
  items: [
    { icono: "google", texto: "Te buscan en Google y no apareces." },
    { icono: "datos", texto: "Tu página es vieja, se demora en abrir o se ve mal en el celular." },
    { icono: "fotos", texto: "Vendes por chat mandando foto por foto y respondiendo «¿precio?» todo el día." },
    { icono: "pedidos", texto: "Llevas pedidos, clientes o inventario en cuadernos y Excel." },
  ],
  cierre: "Todo esto tiene arreglo, y no tarda meses.",
};

/** «Lo que hacemos»: los tres servicios, cada uno con su diagrama (ServicesBento). */
export const servicios = {
  titulo: "Lo que hacemos",
  bento: {
    tienda: {
      titulo: "Tiendas virtuales",
      texto: "Catálogo con carrito, inventario y pedidos que llegan ordenados a tu WhatsApp.",
      precio: `Desde ${cop("2.800.000")}`,
      boton: "Ver tienda virtual",
      href: "/tienda-virtual",
    },
    paginas: {
      titulo: "Diseño de páginas web",
      texto: "Para que te encuentren y te escriban. Rápida y hecha primero para el celular.",
      precio: `Desde ${cop("1.400.000")}`,
      boton: "Ver páginas web",
      href: "/paginas-web",
      conexiones: ["Google", "Google Business", "IA", "WhatsApp"],
    },
    sistema: {
      titulo: "Aplicaciones a la medida",
      texto: "Reservas, inventario, menú digital o registro de clientes, hechos para cómo trabajas.",
      precio: "Lo cotizamos contigo",
      boton: "Ver aplicaciones",
      href: "/sistemas-a-medida",
      // Valores ilustrativos (la gráfica dice "EJEMPLO"): no son datos de un cliente.
      valores: [12, 15, 13, 18, 17, 22, 21, 26, 25, 30, 33, 38],
    },
  },
};

export const portafolio = {
  titulo: "Negocios que ya trabajan así",
  boton: "Ver todo el portafolio",
  // Primero las tiendas: es lo que promete la portada
  orden: ["ipol", "caravana", "danrodedm"],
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

/** Por qué nosotros. */
export const nosotros = {
  titulo: "Un solo equipo diseña, programa y te acompaña",
  // Las fotos de cada punto están en content/escenas.ts, por `icono`.
  items: [
    { icono: "diseno", titulo: "Diseño hecho para ti", texto: "Partimos de tu marca y de cómo vendes. No es una plantilla con tu logo encima." },
    { icono: "programar", titulo: "Lo programamos nosotros", texto: "Quien diseña y quien programa trabajan juntos, así lo que apruebas es lo que recibes." },
    { icono: "nombre", titulo: "Queda a tu nombre", texto: "El dominio y la marca son tuyos." },
    { icono: "capacitacion", titulo: "Te enseñamos a manejarlo", texto: "La capacitación va incluida y te responde una persona del equipo." },
  ],
};

export const pasos = {
  titulo: "De la primera charla a la entrega",
  items: [
    { titulo: "Nos escribes o agendas", texto: "Nos cuentas tu negocio y qué necesitas." },
    { titulo: "Te mandamos la propuesta", texto: "Después de la reunión, en 48 horas: qué incluye, precio y fecha de entrega." },
    { titulo: "Apruebas y arrancamos", texto: "Pagas la mitad y nos mandas tu logo, tus fotos y la información de lo que vendes." },
    { titulo: "Diseñamos y programamos", texto: "Página y tienda: 5 días hábiles. Sitio para empresa: 10. Aplicación: el plazo de tu propuesta." },
    { titulo: "Lo probamos contigo", texto: "Revisas que todo funcione, te enseñamos a manejarlo y pagas la otra mitad." },
  ],
};

export type Paquete = {
  nombre: string;
  precio: string;
  nota?: string;
  incluye: string[];
  adicional?: string;
  boton: string;
  /** Con qué mensaje abre WhatsApp y a qué página lleva «Ver todo lo que incluye». */
  pagina?: PaginaWhatsapp;
  href?: string;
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
        "Conectada a tu WhatsApp",
        "Diseño hecho primero para el celular",
        "Velocidad de 90 o más en Google, garantizada",
        "Lista para que te encuentren en Google, Google Business y la IA",
        "Dominio y hosting el primer año",
        "2 rondas de ajustes",
        "Capacitación para que la manejes tú",
        "Entrega en 5 días hábiles",
      ],
      nota: "IVA incluido",
      pagina: "paginas",
      href: "/paginas-web",
      adicional:
        "Adicional: panel para editar tu página y ver las métricas de tu negocio (se cotiza aparte).",
      boton: COTIZAR,
    },
    {
      // D-175: sitio corporativo con panel básico
      nombre: "Sitio Corporativo con Panel",
      icono: "edificio",
      precio: "Desde $ 2.450.000",
      incluye: [
        "Inicio, Sobre nosotros y Contacto",
        "Una página por cada servicio, hasta 4",
        "WhatsApp o formulario de contacto",
        "Blog para publicar noticias y artículos",
        "Panel para cambiar textos y publicar en el blog",
        "Diseño hecho primero para el celular",
        "Velocidad de 90 o más en Google, garantizada",
        "Lista para que te encuentren en Google, Google Business y la IA",
        "Dominio y hosting el primer año",
        "2 rondas de ajustes",
        "Capacitación para tu equipo",
        "Entrega en 10 días hábiles",
      ],
      nota: "IVA incluido",
      pagina: "empresas",
      href: "/paginas-web-empresas",
      boton: COTIZAR,
    },
    {
      nombre: "Tienda por WhatsApp en 5 Días",
      icono: "tienda",
      precio: "Desde $ 2.800.000",
      nota: "IVA incluido",
      pagina: "tienda",
      href: "/tienda-virtual",
      incluye: [
        "Catálogo con carrito de compras",
        "El pedido te llega ordenado a tu WhatsApp",
        "Panel para manejar tu tienda",
        "Inventario",
        "Un acceso para cada persona",
        "Tus primeros 30 productos, subidos por nosotros",
        "Código QR y kit para compartirla",
        "Velocidad de 90 o más en Google, garantizada",
        "Lista para Google, Google Business y la IA",
        "Dominio y hosting el primer año",
        "2 rondas de ajustes y capacitación",
        "Entrega en 5 días hábiles",
      ],
      boton: COTIZAR,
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
      boton: COTIZAR,
      pagina: "sistemas",
      href: "/sistemas-a-medida",
    },
  ] satisfies Paquete[],
  garantia:
    "Si tu página no saca 90 o más en velocidad móvil de Google, la seguimos ajustando gratis hasta lograrlo.",
  pago: "Paga por partes: 50 % para arrancar y 50 % cuando te entregamos.",
  /** Garantías del Inicio (D-212). `aseguramientos` queda para la landing de campaña. */
  garantias: [
    {
      tipo: "funcionando",
      titulo: "Te la dejamos funcionando",
      cifra: "",
      texto:
        "El día de la entrega hacemos contigo una prueba y te llega a tu WhatsApp. Si algo no funciona, lo arreglamos sin costo antes de cobrarte el segundo 50 %.",
    },
    {
      tipo: "velocidad",
      titulo: "Garantía de velocidad",
      cifra: "90+",
      texto: "Si no saca 90 o más en velocidad móvil de Google, la seguimos ajustando gratis hasta lograrlo.",
    },
    {
      tipo: "mantenimiento",
      titulo: "Mantenimiento opcional",
      cifra: "15 %",
      texto: "15 % del valor del proyecto al mes, si quieres que nos encarguemos del soporte.",
    },
  ],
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
  subtitulo: "Lo que casi todos nos preguntan antes de empezar.",
  items: [
    { p: "¿Página, tienda o aplicación: cuál necesito?", r: "Si vendes un servicio o algo que se cierra hablando, una página. Si vendes productos y la gente te pide precio y fotos, una tienda. Si quieres ordenar reservas, inventario o clientes, una aplicación. Si dudas, escríbenos y te decimos." },
    { p: "¿Qué es una aplicación a la medida?", r: "Un sistema hecho para cómo trabaja tu negocio. Se abre en el navegador del celular o del computador, sin instalar nada, y cada persona del equipo entra con su usuario." },
    { p: "¿Cuánto cuesta?", r: `Las páginas web empiezan en ${cop("1.400.000")}, los sitios para empresa en ${cop("2.450.000")} y las tiendas virtuales en ${cop("2.800.000")}, con IVA incluido. Las aplicaciones se cotizan: en 48 horas después de la reunión tienes el precio y el plazo.` },
    { p: "¿De verdad está en 5 días?", r: "Sí, la página y la tienda: 5 días hábiles desde que apruebas la propuesta y nos mandas tu información. El sitio para empresa toma 10." },
    { p: "¿Qué tengo que tener listo?", r: "Tu logo, tus fotos y la información de tu negocio. Para la tienda, también los nombres y precios de tus primeros 30 productos." },
    { p: "¿Puedo pagar por partes?", r: "Sí: 50 % para arrancar y 50 % cuando te entregamos." },
    { p: "¿Qué pasa después de la entrega?", r: "Te enseñamos a manejar todo. El primer año, el dominio y el hosting van por nuestra cuenta; después los renuevas. El mantenimiento es opcional." },
    { p: "¿Y si apenas empiezo?", r: "Si tienes pocos productos y vendes solo, empieza con el catálogo gratis de WhatsApp Business. Cuando se te quede corto, hablamos." },
    { p: "¿Trabajan fuera de Colombia?", r: "Sí. La página arranca desde 400 USD. La reunión y las entregas son en línea." },
  ],
};

/** Auditoría gratis (D-014), con lugar propio en el Inicio y en las páginas web (D-227). */
export const auditoria = {
  titulo: "¿Ya tienes página? Te\u00A0la\u00A0revisamos gratis.",
  texto: "Miramos cómo se ve en el celular, qué tan rápido abre y si Google la encuentra. Te la entregamos en 48 horas y la vemos juntos en la reunión.",
  boton: "Pedir auditoría gratis",
  enlace: AUDITORIA,
};

export const ctaFinal = {
  titulo: "Cuéntanos qué necesitas y te decimos cómo hacerlo.",
  texto: "Tomamos 4 proyectos nuevos al mes, uno por semana.",
};

export const footer = {
  frase: "Agencia de diseño web y desarrollo de aplicaciones en Bogotá.",
  columnas: [
    {
      titulo: "Servicios",
      links: [
        { label: "Tienda virtual", href: "/tienda-virtual" },
        { label: "Páginas web", href: "/paginas-web" },
        { label: "Páginas para empresas", href: "/paginas-web-empresas" },
        { label: "Aplicaciones a la medida", href: "/sistemas-a-medida" },
        { label: "Precios", href: PRECIOS },
      ],
    },
    {
      titulo: "Arata San",
      links: [
        { label: "Portafolio", href: "/portafolio" },
        { label: "Agendar reunión", href: AGENDAR },
        { label: "Auditoría gratis", href: AUDITORIA },
        { label: "Guías de precios", href: "/guias" },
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

// Menú (D-211): Tienda virtual · Páginas web · Sistemas · Portafolio · Precios · «Cotizar por WhatsApp».
// «Páginas web» abre dos opciones: para tu negocio o para tu empresa.
type Opcion = { label: string; titulo: string; texto: string; href: string; caso: string; captura?: number };
const tiendaMenu: Opcion = { label: "Tienda virtual", titulo: "Tienda virtual", texto: "Con carrito, inventario y pedidos a tu WhatsApp.", href: "/tienda-virtual", caso: "ipol" };
const paginaMenu: Opcion = { label: "Páginas web", titulo: "Página para tu negocio", texto: `5 secciones, lista en 5 días. Desde ${cop("1.400.000")}.`, href: "/paginas-web", caso: "danrodedm" };
const empresaMenu: Opcion = { label: "Empresas", titulo: "Sitio para tu empresa", texto: `Una página por servicio, blog y panel. Desde ${cop("2.450.000")}.`, href: "/paginas-web-empresas", caso: "danrodedm", captura: 1 };
const sistemaMenu: Opcion = { label: "Aplicaciones", titulo: "Aplicaciones a la medida", texto: "Inventario, reservas, menú digital o clientes.", href: "/sistemas-a-medida", caso: "caravana" };

export const menu = {
  /** Celular: las cuatro tarjetas de servicio. */
  servicios: [tiendaMenu, paginaMenu, empresaMenu, sistemaMenu],
  /** Escritorio: con `opciones` abre una ventana con tarjetas. */
  escritorio: [
    { label: tiendaMenu.label, href: tiendaMenu.href },
    { label: paginaMenu.label, href: paginaMenu.href, opciones: [paginaMenu, empresaMenu] },
    { label: sistemaMenu.label, href: sistemaMenu.href },
    { label: "Portafolio", href: "/portafolio" },
    { label: "Precios", href: PRECIOS },
  ] as { label: string; href: string; opciones?: Opcion[] }[],
  links: [
    { label: "Portafolio", href: "/portafolio" },
    { label: "Precios", href: PRECIOS },
  ],
};
