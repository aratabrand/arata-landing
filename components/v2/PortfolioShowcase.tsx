import Ring from "@/components/Ring";
import { Button } from "./Button";
import { Container, SectionHeader } from "./primitives";
import ProjectPreview from "./ProjectPreview";
import ShowcaseCarousel from "./ShowcaseCarousel";
import { portafolio, velocidad } from "@/content/inicio";
import { proyectos } from "@/content/proyectos";

// Portafolio destacado del Inicio. Componente de servidor: las vistas previas se
// renderizan aquí y se le pasan ya hechas al carrusel (que solo maneja el estado).
export default function PortfolioShowcase() {
  const destacados = portafolio.orden.flatMap((slug) => proyectos.filter((p) => p.slug === slug));
  return (
    <section id="trabajos" aria-labelledby="portafolio" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeader
          id="portafolio"
          title={portafolio.titulo}
          action={
            <Button href="/portafolio" variant="secondary">
              {portafolio.boton}
            </Button>
          }
        />

        <div className="mt-10 grid gap-x-6 gap-y-10 lg:grid-cols-3">
          <article className="lg:col-span-2">
            <ShowcaseCarousel
              items={destacados.map(({ slug, nombre, etiqueta, frase }) => ({ slug, nombre, etiqueta, frase }))}
              slides={destacados.map((p) => (
                <ProjectPreview key={p.slug} proyecto={p} sizes="(min-width: 1024px) 760px, calc(100vw - 3.25rem)" />
              ))}
            />
          </article>

          {/* Dato útil en vez de decoración (CLAUDE.md §3): velocidad real */}
          <article className="v2-card flex flex-col justify-between gap-8 p-6 sm:p-7 lg:self-start">
            <div>
              <h3 className="text-v2-h3 text-white">{velocidad.titulo}</h3>
              <p className="mt-1.5 text-fog">{velocidad.fuente}</p>
            </div>
            <div className="flex items-center justify-around gap-4">
              <Ring value={velocidad.escritorio} centerValue={velocidad.escritorio} size={116} stroke={10} label="Escritorio" />
              <Ring value={velocidad.celular} centerValue={velocidad.celular} size={116} stroke={10} label="Celular" />
            </div>
            <p className="text-fog">
              {velocidad.nota} <span className="font-medium text-white">{velocidad.notaFuerte}</span> {velocidad.notaFin}
            </p>
          </article>
        </div>
      </Container>
    </section>
  );
}
