import type { ReactNode } from "react";
import CasosReel, { type CasoReel } from "./CasosReel";
import { Container, Eyebrow, Glow, Acento } from "./primitives";
import Reveal from "@/components/Reveal";
import { casosExito, casosVisibles, datosDelCaso } from "@/content/casos-exito";
import { proyectos } from "@/content/proyectos";
import { cn } from "@/lib/utils";

// Sección "Casos de éxito" del Inicio (D-128). Componente de servidor: arma los datos
// y el celular con el reel es la única parte con JavaScript. Sin casos publicables, no se muestra.
// En /tienda-virtual va con `servicio="catalogo"` (solo casos de catálogo) y la franja de precio en `pie` (D-129).
export default function CasosExito({
  id = "casos",
  servicio,
  pie,
  sinEnlaces = false,
  sinTitulo = false,
  textos,
}: {
  /** Etiqueta, título y texto propios (landing de campaña, D-192); si no, los de casosExito. */
  textos?: { eyebrow?: string; titulo?: string; texto?: string };
  id?: string;
  /** Landings de campaña (D-190): sin enlace a la ficha del caso, nadie sale de la página. */
  sinEnlaces?: boolean;
  /** Va pegada a la sección anterior, que ya tiene el título (Inicio, D-212). */
  sinTitulo?: boolean;
  servicio?: "pagina" | "catalogo";
  pie?: ReactNode;
} = {}) {
  const items: CasoReel[] = casosVisibles(servicio).flatMap((c) => {
    const p = proyectos.find((x) => x.slug === c.slug);
    if (!p) return [];
    return [
      {
        slug: c.slug,
        nombre: p.nombre,
        servicios: p.ficha.servicios,
        lugar: [p.ficha.sector, p.ficha.ciudad].filter(Boolean).join(" · "),
        titulo: c.titulo,
        descripcion: c.descripcion,
        testimonio: c.testimonio,
        logo: c.logo,
        muestra: c.muestra,
        video: c.video,
        datos: datosDelCaso(c.slug),
      },
    ];
  });

  if (items.length === 0) return null;

  return (
    <section
      id={id}
      {...(sinTitulo ? { "aria-label": casosExito.titulo } : { "aria-labelledby": `${id}-titulo` })}
      className={cn("relative scroll-mt-20 overflow-hidden", sinTitulo ? "pb-20 sm:pb-28" : "py-20 sm:py-28")}
    >
      <Glow className="left-[-10%] top-[30%] h-[520px] w-[520px] opacity-60" />
      <Container className="relative">
        {!sinTitulo && (
          <Reveal className="max-w-2xl">
            <Eyebrow>{textos?.eyebrow ?? casosExito.eyebrow}</Eyebrow>
            <h2 id={`${id}-titulo`} className="mt-3 font-display text-v2-h2 font-bold tracking-heading text-white">
              <Acento texto={textos?.titulo ?? casosExito.titulo} />
            </h2>
            <p className="mt-3 max-w-xl text-v2-lead text-fog">{textos?.texto ?? casosExito.texto}</p>
          </Reveal>
        )}

        <Reveal className={sinTitulo ? undefined : "mt-14 sm:mt-16"} variant="scale">
          <CasosReel
            items={items}
            textos={{
              sonidoActivar: casosExito.sonidoActivar,
              sonidoQuitar: casosExito.sonidoQuitar,
              pausar: casosExito.pausar,
              reproducir: casosExito.reproducir,
              anterior: casosExito.anterior,
              siguiente: casosExito.siguiente,
              verCaso: sinEnlaces ? "" : casosExito.verCaso,
            }}
          />
        </Reveal>
        {pie && <div className="mt-16 sm:mt-20">{pie}</div>}
      </Container>
    </section>
  );
}
