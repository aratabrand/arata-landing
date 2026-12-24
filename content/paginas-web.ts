import type { Incluye } from "./servicios";

// /paginas-web — copy APROBADO (D-212) en docs/blueprint/10-estructura-y-textos.md §3B.

/** Espacio que no se parte: el «$» nunca queda solo al final de una línea. */
const cop = (n: string) => `$\u00A0${n}`;
/** Precio fijo en pesos con IVA incluido (D-210, D-212). */
export const PRECIO_PAGINA = { texto: cop("1.400.000"), arranque: cop("700.000"), numero: 1_400_000 };

export const paginasWeb = {
  meta: {
    title: "Diseño de páginas web en Bogotá, en 5 días | Arata San",
    description: `Hacemos la página web de tu negocio en 5 días hábiles: rápida, hecha para el celular y conectada a tu WhatsApp. Desde ${PRECIO_PAGINA.texto}.`,
  },
  hero: {
    etiqueta: "Diseño de páginas web en Bogotá",
    titulo: "Te hacemos la página web de tu negocio,",
    tituloSigue: "lista en 5 días.",
    texto:
      "Hecha primero para el celular, rápida y lista para Google. Quien entra entiende qué haces y te escribe al WhatsApp con un toque.",
    datos: [
      { titulo: `Desde ${PRECIO_PAGINA.texto}`, texto: "IVA incluido, con el dominio y el hosting del primer año." },
      { titulo: "Pagas la mitad para arrancar", texto: `Arrancas con ${PRECIO_PAGINA.arranque} y pagas el resto cuando te la entregamos funcionando.` },
      { titulo: "Lista en 5 días hábiles", texto: "Con 2 rondas de ajustes y la capacitación para que la manejes tú." },
    ],
    casos: ["danrodedm"],
  },
  paraQuien: {
    titulo: "Es para ti si…",
    foto: { src: "/bento/negocio.webp" },
    items: [
      "Tu negocio vive del voz a voz o de Instagram y quieres que te encuentren en Google.",
      "Tienes una página vieja que se ve mal en el celular.",
      "Te piden la página de tu negocio y no tienes qué mandar.",
      "Vendes algo que hay que explicar bien antes de que te compren.",
    ],
    pie: { texto: "¿Vendes muchos productos?", enlace: "Lo tuyo es una tienda virtual", href: "/tienda-virtual" },
  },
  incluye: {
    titulo: "Todo lo que trae tu página web",
    items: [
      { icono: "secciones", titulo: "5 secciones", texto: "Las que tu negocio necesita para explicar qué hace y llevar a la gente a escribirte." },
      { icono: "whatsapp", titulo: "Conectada a tu WhatsApp", texto: "Te escriben con un toque, desde cualquier parte de la página." },
      { icono: "celular", titulo: "Hecha primero para el celular", texto: "Porque es donde te van a ver tus clientes." },
      { icono: "velocidad", titulo: "Rápida, garantizado", texto: "90 o más en la medición de Google. Si no lo logra, la seguimos ajustando gratis." },
      { icono: "google", titulo: "Lista para Google y la IA", texto: "Dejamos configurados Google y tu perfil de Google Business." },
      { icono: "dominio", titulo: "Dominio y hosting", texto: "El primer año va por nuestra cuenta." },
      { icono: "ajustes", titulo: "2 rondas de ajustes", texto: "Para que quede como la quieres." },
      { icono: "capacitacion", titulo: "Capacitación", texto: "Te enseñamos a manejarla." },
    ] satisfies Incluye[],
  },
  panel: {
    etiqueta: "Adicional",
    titulo: "¿Quieres cambiar textos y fotos tú mismo?",
    texto: "Te cotizamos un panel, que también te muestra las métricas de tu negocio.",
    ejemplo: "Café recién tostado",
  },
  comparacion: {
    titulo: "¿Y si la hago yo con una plantilla?",
    texto:
      "Se puede. Si tienes tiempo y te gusta armarla, una plantilla te saca del apuro. Si prefieres que quede lista mientras tú atiendes tu negocio, la hacemos nosotros.",
    columnas: ["Plantilla que armas tú", "Página con Arata San"],
    filas: [
      { que: "Quién la arma", valores: ["Tú", "Nosotros"] },
      { que: "Cuánto se demora", valores: ["Lo que tardes en armarla", "5 días hábiles"] },
      { que: "Diseño", valores: ["El de la plantilla", "Hecho para tu negocio"] },
      { que: "Velocidad", valores: ["La mides y la ajustas tú", "90 o más en Google, garantizado"] },
      { que: "Si algo falla", valores: ["Lo resuelves tú", "Nos escribes"] },
    ],
  },
  casos: {
    titulo: "Páginas que ya están trabajando",
    boton: "Ver todo el portafolio",
    items: [
      { slug: "danrodedm", frase: "De PDF interminables a un catálogo por líneas que lleva a pedir una reunión." },
    ],
  },
  resena: { titulo: "Lo que dice un cliente", slug: "danrodedm", enlace: { texto: "Leer la reseña completa", href: "/portafolio/danrodedm#resena" } },
  dias: {
    titulo: "Cómo son los 5 días",
    texto: "Antes de empezar nos mandas tus textos, tu logo y tus fotos. Con eso listo, empieza a correr el plazo.",
    items: [
      { marca: "1", titulo: "Día 1", texto: "Organizamos tus textos en 5 secciones." },
      { marca: "2–3", titulo: "Días 2 y 3", texto: "Diseñamos y construimos tu página." },
      { marca: "4", titulo: "Día 4", texto: "Te la mostramos y hacemos tus ajustes." },
      { marca: "5", titulo: "Día 5", texto: "La publicamos, la probamos contigo y te enseñamos a manejarla." },
    ],
  },
  precio: {
    antes: "Tu página web, desde",
    precio: PRECIO_PAGINA.texto,
    iva: "IVA incluido",
    texto: `Arrancas con ${PRECIO_PAGINA.arranque} y pagas el resto cuando te la entregamos funcionando.`,
    garantias: [
      {
        tipo: "funcionando",
        titulo: "Te la dejamos funcionando",
        cifra: "",
        texto:
          "El día de la entrega probamos la página contigo: te escribimos desde ella y te llega a tu WhatsApp. Si algo no funciona, lo arreglamos sin costo antes de cobrarte el segundo 50 %.",
      },
      {
        tipo: "velocidad",
        titulo: "Garantía de velocidad",
        cifra: "90+",
        texto: "Si tu página no saca 90 o más en velocidad móvil de Google, la seguimos ajustando gratis hasta lograrlo.",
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
        p: "¿Cuánto cuesta una página web?",
        r: `Con nosotros, desde ${PRECIO_PAGINA.texto} con 5 secciones. Si necesitas más, te damos el precio en la propuesta.`,
        enlace: { texto: "Compara los precios en Colombia", href: "/guias/cuanto-cuesta-una-pagina-web" },
      },
      { p: "¿Qué son las 5 secciones?", r: "Las partes de tu página: por ejemplo, inicio, qué ofreces, trabajos, preguntas y contacto. Las definimos contigo." },
      { p: "¿Tengo que escribir los textos?", r: "Tú nos cuentas qué haces y qué ofreces, y nosotros lo organizamos para que se lea fácil." },
      { p: "¿Voy a salir de primero en Google?", r: "Nadie te lo puede garantizar. Te la entregamos rápida, bien configurada y con tu perfil de Google Business, que es la base para que te encuentren." },
      { p: "¿Puedo pagar por partes?", r: "Sí: 50 % para arrancar y 50 % cuando te entregamos." },
      { p: "¿Hay que pagar algo cada mes?", r: "No es obligatorio. El primer año, el dominio y el hosting van por nuestra cuenta; después los renuevas." },
      {
        p: "¿Tienen sitios para empresas, con varias páginas y blog?",
        r: `Sí, desde ${cop("2.450.000")}, con una página por servicio, blog y panel.`,
        enlace: { texto: "Ver sitios para empresas", href: "/paginas-web-empresas" },
      },
      { p: "¿Trabajan fuera de Bogotá?", r: "Sí, en toda Colombia y también afuera. La reunión y las entregas son en línea." },
    ],
  },
  cta: {
    titulo: "Cuéntanos qué haces y te decimos cómo quedaría tu página.",
    texto: "Tomamos 4 proyectos nuevos al mes, uno por semana.",
  },
};
