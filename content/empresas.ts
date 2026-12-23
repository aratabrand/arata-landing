import type { Incluye } from "./servicios";

// /paginas-web-empresas — copy APROBADO (D-215) en docs/blueprint/10-estructura-y-textos.md §3E.
// Paquete: Sitio Corporativo con Panel (D-175 a D-177). Hasta 4 servicios y 10 días hábiles.

const cop = (n: string) => `$\u00A0${n}`;
/** Precio fijo en pesos con IVA incluido (D-210, D-212). */
export const PRECIO_EMPRESA = { texto: cop("2.450.000"), arranque: cop("1.225.000"), numero: 2_450_000 };

export const empresas = {
  meta: {
    title: "Página web para empresas en Bogotá, con blog y panel | Arata San",
    description: `Hacemos el sitio web de tu empresa: una página por cada servicio, blog y un panel para manejarlo tú. Rápido y listo para Google. Desde ${PRECIO_EMPRESA.texto}.`,
  },
  hero: {
    etiqueta: "Páginas web para empresas en Bogotá",
    titulo: "El sitio web de tu empresa,",
    tituloSigue: "con una página para cada servicio.",
    texto:
      "Tus clientes entienden qué haces, ven quiénes son y te escriben. Tú cambias los textos y publicas noticias desde tu panel, sin llamar a nadie.",
    datos: [
      { titulo: `Desde ${PRECIO_EMPRESA.texto}`, texto: "IVA incluido, con hasta 4 servicios, blog y panel." },
      { titulo: "Pagas la mitad para arrancar", texto: `Arrancas con ${PRECIO_EMPRESA.arranque} y pagas el resto cuando te lo entregamos funcionando.` },
      { titulo: "Listo en 10 días hábiles", texto: "Con 2 rondas de ajustes y la capacitación para tu equipo." },
    ],
    casos: ["danrodedm"],
  },
  paraQuien: {
    titulo: "Es para tu empresa si…",
    foto: { src: "/bento/empresa.webp" },
    items: [
      "Tienes varios servicios y cada uno se explica distinto.",
      "Tus clientes te revisan en internet antes de pedirte una cotización.",
      "Quieres contar quiénes son, su historia y su equipo.",
      "Quieres publicar noticias o artículos y cambiar textos sin depender de nadie.",
    ],
    pie: {
      texto: "¿Solo necesitas presentar tu negocio y que te escriban?",
      enlace: `Te alcanza con una página de 5 secciones, desde ${cop("1.400.000")}`,
      href: "/paginas-web",
    },
  },
  incluye: {
    titulo: "Todo lo que trae el sitio de tu empresa",
    items: [
      { icono: "servicios", titulo: "Una página por cada servicio", texto: "Cada uno bien explicado, para que tu cliente lo entienda y Google lo encuentre. Van hasta 4; si tienes más, te los cotizamos." },
      { icono: "paginas", titulo: "Inicio, Sobre nosotros y Contacto", texto: "Quiénes son, qué hacen y cómo escribirles." },
      { icono: "contacto", titulo: "WhatsApp o formulario", texto: "Te escriben con un toque o te dejan sus datos, como prefieras." },
      { icono: "blog", titulo: "Blog", texto: "Para publicar noticias y artículos de tu empresa." },
      { icono: "panel", titulo: "Panel para manejarlo", texto: "Cambias textos y publicas en el blog tú mismo." },
      { icono: "celular", titulo: "Hecho primero para el celular", texto: "Y también se ve bien en el computador, donde lo abren muchas empresas." },
      { icono: "velocidad", titulo: "Rápido, garantizado", texto: "90 o más en la medición de Google. Si no lo logra, lo seguimos ajustando gratis." },
      { icono: "google", titulo: "Listo para Google y la IA", texto: "Dejamos configurados Google y tu perfil de Google Business." },
      { icono: "dominio", titulo: "Dominio y hosting", texto: "El primer año va por nuestra cuenta, y el dominio queda a tu nombre." },
      { icono: "ajustes", titulo: "2 rondas de ajustes", texto: "Para que quede como lo quieren." },
      { icono: "capacitacion", titulo: "Capacitación", texto: "Le enseñamos a tu equipo a manejar el sitio y el panel." },
    ] satisfies Incluye[],
  },
  comparacion: {
    titulo: "¿Cuál necesitas?",
    columnas: ["Página web", "Sitio para empresa"],
    filas: [
      { que: "Cómo es", valores: ["Una página con 5 secciones", "Varias páginas, una por cada servicio"] },
      { que: "Blog", valores: ["No", "Sí"] },
      { que: "Cambiar textos tú mismo", valores: ["Con el panel adicional", "Incluido"] },
      { que: "Entrega", valores: ["5 días hábiles", "10 días hábiles"] },
      { que: "Precio", valores: [`Desde ${cop("1.400.000")}`, `Desde ${PRECIO_EMPRESA.texto}`] },
      { que: "Te conviene si", valores: ["Ofreces una sola cosa o apenas empiezas", "Tienes varios servicios o publicas noticias"] },
    ],
  },
  casos: {
    // Ninguno es un sitio corporativo con blog y panel: el título no lo dice. Cuando haya uno, va de primero.
    titulo: "Empresas con las que hemos trabajado",
    boton: "Ver todo el portafolio",
    items: [
      { slug: "danrodedm", frase: "De PDF interminables a un catálogo por líneas que lleva a pedir una reunión." },
    ],
  },
  proceso: {
    titulo: "De la primera conversación a tu sitio publicado",
    items: [
      { titulo: "Nos escribes o agendas", texto: "Nos cuentas qué hace tu empresa y qué servicios ofrece." },
      { titulo: "Te mandamos la propuesta", texto: "Después de la reunión, en 48 horas: las páginas que lleva, el precio y la fecha de entrega." },
      { titulo: "Apruebas y arrancamos", texto: "Pagas la mitad y nos mandas el logo, las fotos y la información de cada servicio." },
      { titulo: "Lo construimos y lo revisas", texto: "Te lo mostramos y hacemos tus ajustes." },
      { titulo: "Lo probamos contigo y lo publicamos", texto: "Le enseñamos a tu equipo a manejarlo y pagas la otra mitad." },
    ],
  },
  precio: {
    antes: "El sitio de tu empresa, desde",
    precio: PRECIO_EMPRESA.texto,
    iva: "IVA incluido",
    texto: `Arrancas con ${PRECIO_EMPRESA.arranque} y pagas el resto cuando te lo entregamos funcionando. Incluye hasta 4 servicios; si tienes más, te los cotizamos.`,
    garantias: [
      {
        tipo: "funcionando",
        titulo: "Te lo dejamos funcionando",
        cifra: "",
        texto:
          "El día de la entrega probamos el sitio contigo: el mensaje te llega y publicas tu primera entrada en el blog. Si algo no funciona, lo arreglamos sin costo antes de cobrarte el segundo 50 %.",
      },
      {
        tipo: "velocidad",
        titulo: "Garantía de velocidad",
        cifra: "90+",
        texto: "Si tu sitio no saca 90 o más en velocidad móvil de Google, lo seguimos ajustando gratis hasta lograrlo.",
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
      { p: "¿Cuánto cuesta una página web para empresa?", r: `Con nosotros, desde ${PRECIO_EMPRESA.texto}, IVA incluido, con hasta 4 servicios. Si tienes más, el precio sube. Te damos el precio exacto en la propuesta.` },
      { p: "¿Cuánto se demora?", r: "10 días hábiles desde que apruebas la propuesta y nos mandas la información de tu empresa." },
      { p: "¿Qué puedo cambiar yo?", r: "Los textos del sitio y las entradas del blog, desde tu panel. Te enseñamos a hacerlo." },
      { p: "¿Quién escribe los textos?", r: "Tú nos mandas la información de tu empresa y de cada servicio, y nosotros la organizamos para que se lea fácil." },
      { p: "¿Ya tenemos dominio, sirve?", r: "Sí, usamos el que ya tienen." },
      { p: "¿El sitio va a salir de primero en Google?", r: "Nadie te lo puede garantizar. Te lo entregamos rápido y bien configurado, y con una página por servicio tienes más formas de que te encuentren." },
      { p: "¿Hay que pagar algo cada mes?", r: "No es obligatorio. El primer año, el dominio y el hosting van por nuestra cuenta; después los renuevas. El mantenimiento es opcional." },
      {
        p: "¿Pueden hacer algo más grande, con inventario o reservas?",
        r: "Sí, eso es un sistema a la medida y lo cotizamos contigo.",
        enlace: { texto: "Ver aplicaciones a la medida", href: "/sistemas-a-medida" },
      },
    ],
  },
  cta: {
    titulo: "Cuéntanos qué hace tu empresa y te decimos qué páginas necesita.",
    texto: "Tomamos 4 proyectos nuevos al mes, uno por semana.",
  },
};
