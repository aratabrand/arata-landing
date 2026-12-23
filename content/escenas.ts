// Fotos y avisos de las listas interactivas (D-222), según el `icono` de cada punto.
// Las fotos (public/escenas/ y public/tarjetas/) son escenas de ambiente hechas con IA, sin caras: nunca se presentan
// como clientes, equipo ni testimonio. Los avisos y datos son inventados para el ejemplo y la nota lo dice.

export type Escena = {
  src: string;
  foco?: string;
  /** Vidrio de arriba: quién y qué. */
  aviso: [string, string];
  /** Tarjeta blanca de abajo: qué y cuánto. */
  dato: [string, string];
};

const e = (n: string) => `/escenas/${n}.webp`;

export const notaEscenas = "Fotos y datos de ejemplo.";

const fotos: Escena = { src: e("fotos"), foco: "50% 70%", aviso: ["Mensaje nuevo", "¿Y ese cuánto vale?"], dato: ["Fotos enviadas hoy", "47"] };

export const escenasInicio: Record<string, Escena> = {
  google: { src: e("busca"), foco: "50% 75%", aviso: ["Búsqueda en Google", "Salen otros tres negocios. El tuyo no."], dato: ["Tu negocio", "No aparece"] },
  datos: { src: e("vieja"), foco: "50% 75%", aviso: ["Tu página", "Sigue cargando…"], dato: ["Tiempo en abrir", "9 segundos"] },
  fotos,
  pedidos: { src: e("cuaderno"), foco: "50% 75%", aviso: ["Viernes, 11:40 p. m.", "Todavía pasando pedidos al Excel."], dato: ["Pedidos por pasar", "23"] },
};

export const escenasTienda: Record<string, Escena> = {
  fotos,
  pedidos: { src: e("pedidos"), foco: "50% 45%", aviso: ["Mensaje nuevo", "¿Ya salió mi pedido de ayer?"], dato: ["Pedido de ayer", "Sin anotar"] },
  ventas: { src: e("espera"), foco: "50% 60%", aviso: ["Mensaje nuevo", "Hola, ¿sigues ahí?"], dato: ["Sin respuesta", "40 min"] },
  datos: { src: e("estante"), foco: "50% 65%", aviso: ["Pedido nuevo", "3 cargadores rápidos"], dato: ["En el estante", "Quedan 2"] },
};

export const escenasNosotros: Record<string, Escena> = {
  diseno: { src: "/tarjetas/bosquejo.webp", foco: "50% 40%", aviso: ["Primera ronda", "Así se vería tu portada."], dato: ["Diseño", "Para aprobar"] },
  programar: { src: e("programa"), foco: "50% 65%", aviso: ["Diseño aprobado", "Ya lo estamos programando."], dato: ["Entrega", "Viernes"] },
  nombre: { src: e("llave"), foco: "50% 60%", aviso: ["tunegocio.com", "El dominio quedó a tu nombre."], dato: ["Dueño", "Tú"] },
  capacitacion: { src: "/tarjetas/capacitacion.webp", foco: "50% 70%", aviso: ["Capacitación", "Hoy: cambiar precios y fotos."], dato: ["Si te queda una duda", "Nos escribes"] },
};
