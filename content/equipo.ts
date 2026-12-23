// Equipo (D-219). ◻ POR APROBAR: título, cargos y presentaciones (versiones en docs/blueprint/11-rediseno.md §4).
// ◻ FALTAN LAS FOTOS: /fotos/equipo/{sergio,andres,santiago}.webp (vertical 4:5). Mientras falte alguna,
// la sección se ve en local y en las vistas previas, pero NUNCA en producción (`equipoVisible`).

export type Persona = { nombre: string; cargo: string; texto: string; foto?: string };

export const equipo = {
  titulo: "Los tres con los que vas a hablar",
  texto: "Somos un equipo pequeño: te contesta uno de nosotros, no un asesor de turno.",
  personas: [
    { nombre: "Andrés", cargo: "Comercial", texto: "Es con quien hablas primero. Entiende cómo vendes hoy y te arma la propuesta." },
    { nombre: "Sergio", cargo: "Diseño y desarrollo", texto: "Diseña tu página, la construye y te la muestra antes de publicarla." },
    { nombre: "Santiago", cargo: "Automatización", texto: "Conecta tu página con lo que ya usas, para que nadie copie datos a mano." },
  ] as Persona[],
};

export const equipoVisible = () => process.env.VERCEL_ENV !== "production" || equipo.personas.every((p) => p.foto);
