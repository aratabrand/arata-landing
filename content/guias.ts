import type { FilaTabla } from "@/components/v2/Tabla";
import { PRECIO_EMPRESA } from "./empresas";
import { PRECIO_PAGINA } from "./paginas-web";
import { PRECIO_TIENDA } from "./tienda";

// Guías de precios (/guias) — copy APROBADO (D-216) en docs/blueprint/10-estructura-y-textos.md §3F y §3G,
// con los precios de terceros revisados el 24 dic 2026 (D-227; fuentes en ese documento).
// Al revisar los precios: cambiar las cifras aquí, `revisada`, `revisadaTexto` y la tabla de fuentes.

type Tabla = { tipo: "tabla"; primera: string; franja: [string, string]; columnas: string[]; filas: FilaTabla[]; destacada?: boolean; anchoPrimera?: string };
type Contenido =
  | Tabla
  | { tipo: "lista"; items: { titulo: string; texto?: string }[] }
  | { tipo: "texto"; parrafos: string[] };

export type SeccionGuia = {
  id: string;
  titulo: string;
  /** La tabla ocupa todo el ancho, con el título encima. */
  ancha?: boolean;
  contenido: Contenido;
  nota?: string;
  enlace?: { texto: string; href: string };
};

export type Guia = {
  slug: string;
  meta: { title: string; description: string };
  imagen: string;
  titulo: string;
  respuesta: string;
  /** Una línea para la tarjeta de /guias. */
  resumen: string;
  publicada: string;
  revisada: string;
  secciones: SeccionGuia[];
  faq: { p: string; r: string }[];
  cta: { titulo: string; texto: string };
  /** Tipo que queda elegido en /agendar. */
  tipo: "pagina" | "catalogo";
  masTitulo: string;
  mas: { titulo: string; texto: string; href: string }[];
};

/** El «$» nunca queda solo al final de una línea. */
const pegar = <T,>(x: T): T =>
  (typeof x === "string"
    ? x.replace(/(\$|USD) (?=\d)/g, "$1\u00A0").replace(/(\d) %/g, "$1\u00A0%")
    : Array.isArray(x)
      ? x.map(pegar)
      : x && typeof x === "object"
        ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, pegar(v)]))
        : x) as T;

export const autorGuias = { nombre: "Sergio Cuevas", cargo: "Diseñador y desarrollador web" };
export const revisadaTexto = "Precios revisados en diciembre de 2026";

const PAGINA_WEB = "/guias/cuanto-cuesta-una-pagina-web";
const TIENDA = "/guias/cuanto-cuesta-una-tienda-virtual";

export const guias: Guia[] = pegar<Guia[]>([
  {
    slug: "cuanto-cuesta-una-pagina-web",
    meta: {
      title: "¿Cuánto cuesta una página web en Colombia en 2026?",
      description: "Precios en pesos de una página sencilla, un sitio para empresa y una tienda. Qué hace subir el precio, qué pagas cada año y qué preguntar antes.",
    },
    imagen: "/og/og-guia-pagina-web.png",
    titulo: "¿Cuánto cuesta una página web en Colombia?",
    respuesta:
      "Una página web sencilla cuesta entre $ 400.000 y $ 1.500.000 con una agencia que publica sus precios. Un sitio para empresa, entre $ 1.300.000 y $ 3.700.000 en su versión básica. Una tienda virtual arranca entre $ 1.700.000 y $ 4.000.000. Aparte se pagan cada año el dominio y el hosting.",
    resumen: "Precios por tipo de página, lo que se paga cada año y qué preguntar antes de contratar.",
    publicada: "2026-12-24",
    revisada: "2026-12-24",
    tipo: "pagina",
    secciones: [
      {
        id: "precios",
        titulo: "Precios por tipo de página",
        ancha: true,
        contenido: {
          tipo: "tabla",
          primera: "Qué necesitas",
          franja: ["Precios desde", "Diciembre de 2026"],
          columnas: ["Otras agencias", "Con Arata San"],
          destacada: true,
          anchoPrimera: "w-[38%]",
          filas: [
            { que: "Página sencilla, para presentar tu negocio", valores: ["$ 399.000 a $ 1.490.000", PRECIO_PAGINA.texto] },
            { que: "Sitio para empresa, con varias páginas", valores: ["$ 1.300.000 a $ 3.690.000", PRECIO_EMPRESA.texto] },
            { que: "Tienda virtual", valores: ["$ 1.700.000 a $ 4.000.000", PRECIO_TIENDA.texto] },
            { que: "Sistema a la medida", valores: ["Se cotiza", "Se cotiza"] },
          ],
        },
        nota: "Son precios «desde» que cada agencia publica en su página. No todos incluyen lo mismo, y algunos no incluyen el IVA. Los nuestros sí.",
      },
      {
        id: "por-que",
        titulo: "Por qué una cuesta $ 400.000 y otra $ 3.000.000",
        contenido: {
          tipo: "lista",
          items: [
            { titulo: "Plantilla o diseño propio", texto: "Cambiarle el logo a una plantilla toma horas. Diseñar para tu negocio toma días." },
            { titulo: "Cuántas páginas", texto: "No es igual una sola página que una por cada servicio." },
            { titulo: "Quién hace el trabajo de organizar", texto: "En algunas tú entregas todo listo; en otras te ayudan a ordenarlo." },
            { titulo: "Lo que hace", texto: "Carrito, inventario, reservas o pagos cuestan más que mostrar información." },
            { titulo: "Qué pasa después", texto: "Pregunta quién responde si algo falla al mes siguiente." },
          ],
        },
      },
      {
        id: "cada-ano",
        titulo: "Lo que se paga cada año",
        contenido: {
          tipo: "tabla",
          primera: "Gasto",
          franja: ["Después de publicar", "Cada año"],
          columnas: ["Cuánto", "¿Obligatorio?"],
          destacada: false,
          anchoPrimera: "w-[28%]",
          filas: [
            { que: "Dominio y hosting", valores: ["Entre $ 150.000 y $ 500.000 al año para una página pequeña", "Sí"] },
            { que: "Mantenimiento", valores: ["Depende de la agencia. El nuestro es el 15 % del valor del proyecto al mes", "No"] },
          ],
        },
        nota: "Ojo con el primer año: muchos precios de dominio son una promoción. Pregunta cuánto cuesta renovarlo.",
      },
      {
        id: "que-preguntar",
        titulo: "Qué preguntar antes de contratar",
        contenido: {
          tipo: "lista",
          items: [
            { titulo: "¿El precio incluye IVA?" },
            { titulo: "¿El dominio queda a mi nombre?" },
            { titulo: "¿Cuánto pago el segundo año?" },
            { titulo: "¿Cuántos cambios puedo pedir?" },
            { titulo: "¿Qué tan rápido abre en el celular?", texto: "Pide que te lo midan en PageSpeed, la prueba gratis de Google." },
            { titulo: "¿Puedo ver páginas que ya hicieron, funcionando?" },
            { titulo: "¿Cuándo pago la última parte?" },
          ],
        },
      },
      {
        id: "hacerla-yo",
        titulo: "¿Y si la hago yo?",
        contenido: {
          tipo: "texto",
          parrafos: [
            "Si apenas empiezas y tienes tiempo, un creador de páginas con plantilla te sirve para arrancar.",
            "Págale a alguien cuando el tiempo que le dedicas valga más que el precio, o cuando ya estés perdiendo clientes porque no te encuentran.",
          ],
        },
      },
      {
        id: "ejemplo",
        titulo: "Un ejemplo nuestro",
        contenido: {
          tipo: "texto",
          parrafos: [
            "Danrodedm vende maquinaria de alto valor en Bogotá. Quien entraba a su página se encontraba con PDF interminables. Pasamos esas fichas a un catálogo organizado por línea, con un botón para pedir reunión. La hicimos en 5 días.",
          ],
        },
        enlace: { texto: "Ver el caso", href: "/portafolio/danrodedm" },
      },
    ],
    faq: [
      { p: "¿Cuánto cuesta una página web al mes?", r: "Si la pagas completa, solo renuevas dominio y hosting cada año. Algunas agencias trabajan por suscripción: vimos una de $ 2.800.000 al año más IVA, unos $ 233.000 al mes. Pregunta qué pasa con tu página si dejas de pagar." },
      { p: "¿Cuánto se demora?", r: "Una página sencilla, con nosotros, 5 días hábiles. Un sitio para empresa, 10." },
      { p: "¿Es mejor una página o Instagram?", r: "Sirven para cosas distintas. En Instagram te ven los que te siguen; en Google te encuentra quien ya está buscando lo que vendes." },
      { p: "¿Por qué hay páginas gratis?", r: "Porque traen la marca de la plataforma, una dirección que no es tuya o menos funciones. Para probar, alcanzan." },
    ],
    cta: { titulo: "Cuéntanos qué necesitas y te damos el precio exacto.", texto: "Tomamos 4 proyectos nuevos al mes, uno por semana." },
    masTitulo: "Sigue por aquí",
    mas: [
      { titulo: "Páginas web", texto: `Lista en 5 días hábiles, desde ${PRECIO_PAGINA.texto}.`, href: "/paginas-web" },
      { titulo: "Sitios para empresas", texto: `Una página por servicio, blog y panel, desde ${PRECIO_EMPRESA.texto}.`, href: "/paginas-web-empresas" },
      { titulo: "Guía de tiendas virtuales", texto: "Cuánto cuesta cada opción, de la gratis a la hecha por una agencia.", href: TIENDA },
    ],
  },
  {
    slug: "cuanto-cuesta-una-tienda-virtual",
    meta: {
      title: "¿Cuánto cuesta una tienda virtual en Colombia en 2026?",
      description: "Compara en pesos: catálogo gratis, app, Tiendanube, Shopify o tienda hecha por una agencia. Mensualidades, comisiones y cuál te conviene.",
    },
    imagen: "/og/og-guia-tienda-virtual.png",
    titulo: "¿Cuánto cuesta una tienda virtual en Colombia?",
    respuesta:
      "Depende de quién la arme. Si la armas tú, va de gratis a unos $ 250.000 al mes. Si te la hace una agencia, arranca entre $ 1.700.000 y $ 4.000.000. Y si recibes pagos en línea, la pasarela cobra una comisión por cada venta.",
    resumen: "De la opción gratis a la tienda hecha por una agencia, con mensualidades y comisiones.",
    publicada: "2026-12-24",
    revisada: "2026-12-24",
    tipo: "catalogo",
    secciones: [
      {
        id: "opciones",
        titulo: "Las opciones, de la más barata a la más completa",
        ancha: true,
        contenido: {
          tipo: "tabla",
          primera: "Opción",
          franja: ["Cinco formas de tener tu tienda", "Diciembre de 2026"],
          columnas: ["Cuánto cuesta", "Te conviene si"],
          destacada: false,
          anchoPrimera: "w-[26%]",
          filas: [
            { que: "Catálogo de WhatsApp Business", href: "https://faq.whatsapp.com/493359721245754/?locale=es_ES", valores: ["Gratis, hasta 500 productos", "Apenas empiezas y vendes solo"] },
            { que: "App de catálogo", valores: ["Gratis con pocos productos; vimos planes pagos de $ 299.000 al año a $ 79.900 al mes", "Quieres armarla tú, con carrito y enlace"] },
            { que: "Tiendanube", href: "https://www.tiendanube.com/blog/tiendanube-costos/", valores: ["$ 33.900, $ 74.900 o $ 249.900 al mes", "Quieres armarla tú y recibir pagos en línea"] },
            { que: "Shopify", href: "https://www.shopify.com/pricing", valores: ["Unos USD 25 al mes en el plan básico, más 2 % por venta porque en Colombia cobras con una pasarela externa", "Vendes bastante y manejas varios canales"] },
            { que: "Tienda hecha por una agencia", valores: ["Desde $ 1.700.000 a $ 4.000.000", "Quieres que quede lista sin armarla tú"] },
          ],
        },
        nota: "El precio de Shopify es en dólares y cambia según el país: confírmalo en su página antes de decidir.",
      },
      {
        id: "un-ano",
        titulo: "Haz la cuenta a un año",
        contenido: {
          tipo: "tabla",
          primera: "Opción",
          franja: ["Primer año", "En pesos"],
          columnas: ["Cuánto pagas", "Quién la arma"],
          destacada: false,
          anchoPrimera: "w-[36%]",
          filas: [
            { que: "Tiendanube, plan de $ 74.900", valores: ["$ 898.800", "Tú"] },
            { que: "App de $ 79.900 al mes", valores: ["$ 958.800", "Tú"] },
            { que: "Tienda con Arata San", valores: [`${PRECIO_TIENDA.texto}. El segundo año solo renuevas dominio y hosting`, "Nosotros"] },
          ],
        },
        nota: "Si solo miras el precio, una plataforma sale más barata al principio. La diferencia está en quién la arma, quién sube los productos y qué tanto se ajusta a tu forma de vender.",
      },
      {
        id: "comision",
        titulo: "La comisión de los pagos en línea",
        contenido: {
          tipo: "texto",
          parrafos: [
            "Las pasarelas cobran por cada venta. Wompi publica 2,65 % más $ 700 más IVA en su plan Avanzado. En una venta de $ 100.000 son unos $ 4.000.",
            "Si el cliente te paga por Nequi o transferencia directo a ti, esa comisión no existe.",
          ],
        },
        enlace: { texto: "Ver las tarifas de Wompi", href: "https://wompi.com/es/co/planes-tarifas/" },
      },
      {
        id: "que-sube",
        titulo: "Qué hace subir el precio",
        contenido: {
          tipo: "lista",
          items: [
            { titulo: "Cuántos productos tienes y cuántas tallas o colores" },
            { titulo: "Si manejas inventario entre el local y la tienda" },
            { titulo: "Precios aparte para mayoristas" },
            { titulo: "Pagos en línea, envíos o facturación electrónica" },
            { titulo: "Quién sube los productos y toma las fotos" },
          ],
        },
      },
      {
        id: "pago-o-whatsapp",
        titulo: "¿Pago en línea o pedidos por WhatsApp?",
        contenido: {
          tipo: "texto",
          parrafos: [
            "Si tus clientes ya te preguntan por chat y te pagan por Nequi o contra entrega, empieza con pedidos por WhatsApp: es más simple y no pagas comisión.",
            "Si vendes a otras ciudades y la gente compra sin preguntar, el pago en línea te ayuda. También puedes empezar con uno y agregar el otro después.",
          ],
        },
      },
      {
        id: "ejemplo",
        titulo: "Un ejemplo nuestro",
        contenido: {
          tipo: "texto",
          parrafos: [
            "Ipol vende accesorios al detal y por mayor en Bogotá. Hoy el local y la tienda en línea usan un solo inventario, y los pedidos de mayoristas van aparte. La hicimos en 5 días.",
          ],
        },
        enlace: { texto: "Ver el caso", href: "/portafolio/ipol" },
      },
    ],
    faq: [
      { p: "¿Cuánto cuesta una tienda con ustedes?", r: `Desde ${PRECIO_TIENDA.texto}, IVA incluido, con tus primeros 30 productos montados.` },
      { p: "¿Puedo empezar gratis?", r: "Sí. Con pocos productos y vendiendo solo, el catálogo de WhatsApp Business te sirve." },
      { p: "¿Necesito Cámara de Comercio para vender por internet?", r: "Una tienda virtual es un negocio como cualquier otro. Revisa tu caso con tu contador o en la Cámara de Comercio de tu ciudad." },
      { p: "¿Cuánto se demora?", r: "La nuestra, 5 días hábiles desde que apruebas y nos mandas la información de tus primeros 30 productos." },
    ],
    cta: { titulo: "Cuéntanos qué vendes y te decimos cuál te conviene.", texto: "Tomamos 4 proyectos nuevos al mes, uno por semana." },
    masTitulo: "Sigue por aquí",
    mas: [
      { titulo: "Tienda virtual", texto: `Con carrito, inventario y pedidos a tu WhatsApp, desde ${PRECIO_TIENDA.texto}.`, href: "/tienda-virtual" },
      { titulo: "Aplicaciones a la medida", texto: "Inventario, reservas, menú digital o clientes.", href: "/sistemas-a-medida" },
      { titulo: "Guía de páginas web", texto: "Cuánto cuesta cada tipo de página y qué preguntar antes de contratar.", href: PAGINA_WEB },
    ],
  },
]);

export const guiasPagina = {
  meta: {
    title: "Guías de precios de páginas y tiendas | Arata San",
    description: "Cuánto cuesta una página web o una tienda virtual en Colombia, con precios en pesos, lo que se paga cada año y qué preguntar antes de contratar.",
  },
  titulo: "Cuánto cuesta estar en internet.",
  texto: "Precios en pesos de lo que se consigue hoy en Colombia, con lo nuestro al lado, para que compares antes de escribirnos.",
  leer: "Leer la guía",
  cta: { titulo: "¿Prefieres que te lo digamos nosotros?", texto: "Cuéntanos qué necesitas y te damos el precio exacto." },
};
