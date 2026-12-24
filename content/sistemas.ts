// /sistemas-a-medida — sale de la segunda mitad de /catalogos-y-sistemas (D-211).
// Copy APROBADO (D-214, D-234): docs/blueprint/10-estructura-y-textos.md §3D y §3K.
import type { SeccionGuia } from "./guias";

export const sistemas = {
  meta: {
    title: "Aplicaciones a la medida para negocios en Bogotá | Arata San",
    description:
      "Hacemos aplicaciones para tu negocio que se abren en el navegador: inventario, pedidos, reservas o clientes. Te mandamos la propuesta en 48 horas.",
  },
  hero: {
    etiqueta: "Desarrollo de aplicaciones a la medida en Bogotá",
    titulo: "Tu negocio en orden,",
    tituloSigue: "sin cuadernos ni Excel.",
    texto: "Hacemos la aplicación que necesitas para cómo trabajas hoy: inventario, pedidos, reservas o clientes en un solo lugar. Se abre en el navegador, desde el celular o el computador, sin instalar nada.",
    datos: [
      { titulo: "Lo cotizamos contigo", texto: "El precio depende de lo que necesites ordenar." },
      { titulo: "Propuesta en 48 horas", texto: "Después de la reunión: qué hace el sistema, precio y plazo." },
      { titulo: "Pagas la mitad para arrancar", texto: "Y la otra mitad cuando te lo entregamos." },
    ],
    casos: ["ipol", "caravana"],
  },
  paraQuien: {
    titulo: "Es para ti si…",
    foto: { src: "/escenas/cuaderno.webp", foco: "50% 75%" },
    items: [
      "Anotas las citas en un cuaderno y a veces se cruzan.",
      "El inventario está en un Excel que solo entiende una persona.",
      "Para saber cuánto vendiste, tienes que sentarte a sumar.",
      "Preguntas todo el día en qué va cada pedido.",
      "Pagas un programa y usas solo una parte.",
    ],
  },
  opciones: {
    titulo: "¿Qué quieres ordenar?",
    items: [
      { icono: "inventario", titulo: "Inventario y pedidos", texto: "Un solo inventario para tu local y tu tienda en línea, y cada pedido por etapas." },
      { icono: "reservas", titulo: "Reservas", texto: "Tus clientes apartan su cita o su mesa solos." },
      { icono: "menu", titulo: "Menú digital", texto: "Tu carta en el celular de tus clientes." },
      { icono: "clientes", titulo: "Registro de clientes (CRM)", texto: "Quién te compra, cuándo y qué." },
      { icono: "mayor", titulo: "Ventas por mayor", texto: "Pedidos y precios de mayoristas aparte de los del detal." },
      { icono: "otros", titulo: "O lo que tu negocio necesite", texto: "Nos cuentas cómo trabajas y te decimos si se puede y cómo." },
    ],
  },
  comparacion: {
    titulo: "¿Excel, un programa ya hecho o una aplicación a la medida?",
    columnas: ["Excel o cuaderno", "Programa con mensualidad", "Aplicación a la medida"],
    filas: [
      { que: "Cuánto cuesta", valores: ["Gratis o casi", "Un pago cada mes", "Se cotiza según lo que necesites"] },
      { que: "Quién se adapta", valores: ["Tú lo armas a mano", "Tú, a como funciona el programa", "Ella, a como trabajas"] },
      { que: "Tu equipo", valores: ["Todos tocan el mismo archivo", "Según el plan que pagues", "Cada persona entra con su usuario"] },
      { que: "Cuándo empiezas", valores: ["Hoy", "Cuando lo configures", "En el plazo que va en la propuesta"] },
      {
        que: "Te conviene si",
        valores: ["Apenas empiezas y manejas pocos datos", "Necesitas algo común, como facturar o llevar la contabilidad", "Trabajas de una forma que ningún programa cubre"],
      },
    ],
    nota: "Si un programa ya hecho te sirve, te lo decimos en la reunión.",
    enlace: { texto: "Ver la guía con precios", href: "/guias/excel-programa-o-aplicacion-a-la-medida" },
  },
  navegador: {
    id: "navegador",
    titulo: "Se abre en el navegador, sin descargar nada",
    contenido: {
      tipo: "lista",
      items: [
        { titulo: "Abres un enlace y entras con tu usuario" },
        { titulo: "Sirve en iPhone, Android y computador" },
        { titulo: "Si cambiamos algo, le llega a todo tu equipo a la vez" },
        { titulo: "Puedes dejarla en la pantalla de inicio de tu celular, con su ícono" },
      ],
    },
  } satisfies SeccionGuia,
  propuesta: {
    id: "propuesta",
    titulo: "Antes de pagar sabes qué vas a recibir",
    contenido: {
      tipo: "lista",
      items: [
        { titulo: "Qué hace la aplicación, pantalla por pantalla" },
        { titulo: "Quién entra y qué puede ver cada persona" },
        { titulo: "El precio total y el plazo" },
        { titulo: "Qué no incluye" },
      ],
    },
    nota: "Todo va en la propuesta, 48 horas después de la reunión.",
  } satisfies SeccionGuia,
  casos: {
    titulo: "Negocios que ya se organizaron",
    boton: "Ver todo el portafolio",
    items: [
      { slug: "ipol", frase: "Un solo inventario para el local y la web, mayoristas aparte y un acceso para cada persona del equipo." },
      { slug: "caravana", frase: "Inventario, pedidos y datos de venta en un panel que se maneja desde el celular." },
    ],
  },
  proceso: {
    titulo: "Primero entendemos cómo trabajas",
    items: [
      { titulo: "Nos escribes o agendas", texto: "Nos cuentas qué haces hoy a mano y qué se te enreda." },
      { titulo: "Te mandamos la propuesta", texto: "Después de la reunión, en 48 horas: qué hace el sistema, precio y plazo." },
      { titulo: "Apruebas y arrancamos", texto: "Pagas la mitad para arrancar." },
      { titulo: "Lo construimos y lo pruebas", texto: "Lo revisas y hacemos los ajustes antes de entregar." },
      { titulo: "Te enseñamos a usarlo", texto: "Capacitación incluida, para ti y tu equipo." },
    ],
  },
  faq: {
    titulo: "Preguntas frecuentes",
    items: [
      { p: "¿Cuánto cuesta un sistema a la medida?", r: "Depende de lo que tenga que hacer. En la reunión vemos qué necesitas y en 48 horas te mandamos el precio y el plazo." },
      { p: "¿Puedo empezar con algo pequeño?", r: "Sí. Empezamos por lo que más se te enreda y después agregamos lo demás, cotizado aparte." },
      { p: "¿Cuánto se demora?", r: "El plazo va en la propuesta, según lo que necesites." },
      { p: "¿Lo puede usar todo mi equipo?", r: "Sí, cada persona entra con su propio usuario." },
      { p: "¿Sirve desde el celular?", r: "Sí. Lo hacemos primero para el celular y también funciona en el computador." },
      { p: "¿La aplicación sale en App Store o Google Play?", r: "No. Se abre en el navegador con un enlace, así que tu equipo no tiene que descargar nada." },
      { p: "¿Necesita internet?", r: "Sí. Funciona con wifi o con los datos del celular." },
      { p: "¿Y si solo quiero vender por internet?", r: "Entonces lo tuyo es una tienda virtual: catálogo con carrito, inventario y pedidos al WhatsApp, lista en 5 días hábiles." },
      { p: "¿Puedo pagar por partes?", r: "Sí: 50 % para arrancar y 50 % cuando te entregamos." },
    ],
  },
  cta: {
    titulo: "Cuéntanos qué se te enreda y te decimos cómo ordenarlo.",
    texto: "Tomamos 4 proyectos nuevos al mes, uno por semana.",
  },
};
