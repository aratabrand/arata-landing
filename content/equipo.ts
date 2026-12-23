// Equipo (D-223). Nombres y cargos dictados por Sergio; fotos reales que entregó (public/equipo/).

export type Persona = { nombre: string; cargo: string; foto: string };

export const equipo = {
  titulo: "Los tres con los que vas a hablar",
  texto: "Somos un equipo pequeño: te contesta uno de nosotros, no un asesor de turno.",
  personas: [
    { nombre: "Sergio Cuevas", cargo: "Diseñador y desarrollador web", foto: "/equipo/sergio.webp" },
    { nombre: "Andrés Cuadros", cargo: "Ventas, marketing y networking", foto: "/equipo/andres.webp" },
    { nombre: "Santiago Duque", cargo: "Automatización y agentes de IA", foto: "/equipo/santiago.webp" },
  ] as Persona[],
};
