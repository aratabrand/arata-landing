import Image from "next/image";
import Link from "next/link";
import { Button } from "./Button";
import { Celular } from "./Foto";
import { Container } from "./primitives";
import ShowcaseCarousel from "./ShowcaseCarousel";
import { portafolio } from "@/content/inicio";
import { proyectos, type Proyecto } from "@/content/proyectos";
import { cn } from "@/lib/utils";

// Portafolio grande (D-219): el sitio real en computador y, encima, el mismo sitio en el celular.

export function VistaProyecto({ proyecto: p, sizes, priority = false, className }: { proyecto: Proyecto; sizes: string; priority?: boolean; className?: string }) {
  return (
    <div className={cn("relative aspect-[4/5] overflow-hidden rounded-foto bg-surface-2 sm:aspect-[16/10]", className)}>
      <Image src={p.capturas[0].src} alt={p.capturas[0].alt} fill sizes={sizes} priority={priority} className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
      {p.movil && <Celular src={p.movil} sizes="(min-width: 640px) 220px, 46vw" className="absolute -bottom-[7%] right-[6%] w-[46%] sm:-bottom-[14%] sm:w-[20%]" />}
    </div>
  );
}

export function TarjetaProyecto({
  proyecto: p,
  frase,
  enlace = true,
  nivel: Nivel = "h3",
  sizes = "(min-width: 1300px) 1040px, 88vw",
  priority = false,
}: {
  proyecto: Proyecto;
  frase?: string;
  /** false = sin enlace a la ficha (landings de campaña, D-190). */
  enlace?: boolean;
  nivel?: "h2" | "h3";
  sizes?: string;
  priority?: boolean;
}) {
  const cuerpo = (
    <>
      <VistaProyecto proyecto={p} sizes={sizes} priority={priority} />
      <div className="mt-5 flex items-start justify-between gap-6 px-1 sm:mt-6">
        <div>
          <Nivel className="font-display text-2xl font-bold tracking-heading text-white sm:text-3xl">{p.nombre}</Nivel>
          <p className="mt-1.5 max-w-xl leading-relaxed text-fog">{frase ?? p.frase}</p>
        </div>
        {enlace && <span className="shrink-0 pt-1.5 font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors group-hover:decoration-lime">Ver caso</span>}
      </div>
    </>
  );
  return enlace ? (
    <Link href={`/portafolio/${p.slug}`} className="group block">
      {cuerpo}
    </Link>
  ) : (
    <div className="group">{cuerpo}</div>
  );
}

export default function PortfolioShowcase() {
  const destacados = portafolio.orden.flatMap((slug) => proyectos.filter((p) => p.slug === slug));
  return (
    <section id="trabajos" aria-labelledby="portafolio" className="scroll-mt-20 overflow-hidden py-20 sm:py-28">
      <ShowcaseCarousel
        titulo={
          <h2 id="portafolio" className="max-w-2xl font-display text-v2-h2 font-bold tracking-heading text-white">
            {portafolio.titulo}
          </h2>
        }
        etiquetas={destacados.map((p) => p.slug)}
      >
        {destacados.map((p) => (
          <TarjetaProyecto key={p.slug} proyecto={p} />
        ))}
      </ShowcaseCarousel>
      <Container className="mt-10 text-center">
        <Button href="/portafolio" variant="secondary" size="lg">
          {portafolio.boton}
        </Button>
      </Container>
    </section>
  );
}
