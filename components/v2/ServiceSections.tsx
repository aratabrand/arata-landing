import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "./iconos";
import Reveal from "@/components/Reveal";
import EditorEjemplo from "./EditorEjemplo";
import Titulo from "./Titulo";
import { Button } from "./Button";
import { Container, Entrada, SectionHeader, ENLACE_TEXTO } from "./primitives";
import ProjectPreview from "./ProjectPreview";
import Spotlight from "./Spotlight";
import HoverCapsule from "./HoverCapsule";
import { Assurances } from "./Pricing";
import { AGENDAR, auditoria } from "@/content/inicio";
import { proyectos, type Proyecto } from "@/content/proyectos";
import type { Incluye } from "@/content/servicios";
import { cn } from "@/lib/utils";

// Secciones de las páginas de servicio (/paginas-web y la landing /lp/catalogos).
// Todas son componentes de servidor: el texto llega en el HTML (SEO/GEO) y solo los
// reveals y el spotlight hidratan. Estructura: 02-arquitectura.md §3.2 y §3.3.

const porSlug = (slug: string) => proyectos.find((p) => p.slug === slug) as Proyecto;

/** Lleva a /agendar con el tipo de proyecto ya elegido en el paso 1. */
export const agendarCon = (tipo?: string) => (tipo ? `${AGENDAR}?tipo=${tipo}` : AGENDAR);

/* ── Hero ─────────────────────────────────────────────────────────────── */

export function ServiceHero({
  etiqueta,
  titulo,
  texto,
  cta,
  ctaSecundario,
  casos,
  tipo,
  enlace,
}: {
  etiqueta: string;
  titulo: string;
  texto: string;
  cta: string;
  ctaSecundario: string;
  casos: string[];
  tipo: string;
  /** Adónde lleva el botón principal; por defecto /agendar con el tipo elegido (D-197: landings van directo al calendario). */
  enlace?: string;
}) {
  const [a, b] = casos.map(porSlug);
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32">
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="text-center lg:text-left">
          {/* El h1 no se anima: es el LCP (04-sistema-de-diseno.md §12) */}
          <h1 className="mx-auto max-w-2xl text-v2-hero text-white lg:mx-0">
            {titulo}
          </h1>
          <Entrada etiqueta={etiqueta} texto={texto} className="mx-auto mt-6 lg:mx-0" />
          <div className="mt-8 flex animate-fade-up flex-col items-stretch gap-3 [animation-delay:140ms] sm:flex-row sm:justify-center lg:justify-start">
            <Button href={enlace ?? agendarCon(tipo)} size="lg">
              {cta}
            </Button>
            <Button href="#casos" size="lg" variant="secondary">
              {ctaSecundario}
            </Button>
          </div>
        </div>

        {/* Dos trabajos reales del servicio, enmarcados y superpuestos */}
        <div className="relative mx-auto w-full max-w-xl animate-fade-up [animation-delay:120ms] lg:max-w-none">
          <div className="relative pb-[18%] pr-[14%]">
            <div className="v2-frame aspect-[16/10]">
              <ProjectPreview proyecto={a} priority sizes="(min-width: 1024px) 480px, 86vw" />
            </div>
            {b && (
              <div className="v2-frame absolute bottom-0 right-0 aspect-[16/10] w-[52%] outline outline-8 outline-noche">
                <ProjectPreview proyecto={b} sizes="(min-width: 1024px) 260px, 46vw" />
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ── Para quién es: bento con foto (D-224, referencia de Sergio) ──────── */

// Una lima y una blanca en diagonal; las otras dos, oscuras
const TONOS = [
  { caja: "bg-lime text-ink", raya: "bg-ink" },
  { caja: "v2-card text-white", raya: "bg-lime" },
  { caja: "v2-card text-white", raya: "bg-lime" },
  { caja: "bg-white text-ink", raya: "bg-ink" },
];

export function ForWhoSection({
  titulo,
  items,
  foto,
  pie,
}: {
  titulo: string;
  /** Cuatro frases, una por cuadro. Si son cinco, la última va a lo ancho (D-234). */
  items: string[];
  foto: { src: string; foco?: string };
  /** Para quien no es: lo lleva al servicio que sí le sirve. */
  pie?: { texto: string; enlace: string; href: string };
}) {
  return (
    <section aria-labelledby="para-quien" className="py-20 sm:py-24">
      <Container>
        <SectionHeader id="para-quien" title={titulo} />
        <div className="mt-10 grid gap-3 sm:gap-4 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-card bg-surface-1 lg:aspect-auto lg:min-h-[31rem]">
            <Image src={foto.src} alt="" fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover" style={{ objectPosition: foto.foco }} />
          </Reveal>
          <ul className="grid gap-3 min-[380px]:grid-cols-2 sm:gap-4">
            {items.map((t, i) => (
              <Reveal
                as="li"
                key={t}
                delay={i * 70}
                className={cn("flex min-h-[9rem] flex-col justify-between gap-6 rounded-card p-4 sm:min-h-[14rem] sm:p-6", (TONOS[i] ?? TONOS[1]).caja, i > 0 && "last:odd:min-h-0 last:odd:min-[380px]:col-span-2")}
              >
                <span aria-hidden className={cn("block h-[3px] w-7 rounded-full", (TONOS[i] ?? TONOS[1]).raya)} />
                <p className="text-pretty text-base sm:text-v2-lead">{t}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        {pie && (
          <p className="mt-6 text-fog">
            {pie.texto}{" "}
            <Link href={pie.href} className={ENLACE_TEXTO}>
              {pie.enlace}
            </Link>
          </p>
        )}
      </Container>
    </section>
  );
}

/** Franja de precio dentro de una sección (Tienda por WhatsApp). */
export function PriceBar({
  precio,
  antes,
  enlace,
  nota,
  pago,
  boton,
  tipo,
}: {
  precio: string;
  /** Precio normal tachado al lado, cuando hay oferta (D-192). */
  antes?: string;
  /** Adónde lleva el botón; por defecto /agendar con el tipo (D-197). */
  enlace?: string;
  nota: string;
  pago: string;
  boton: string;
  tipo: string;
}) {
  return (
    <div className="mt-6 flex flex-col gap-5 v2-destacada rounded-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
      <div>
        <p className="text-v2-h2 text-lime">
          {precio}{" "}
          {antes && (
            <>
              <span className="sr-only">, antes </span>
              <s className="text-lg font-medium tracking-normal text-fog-dim">{antes}</s>
            </>
          )}
        </p>
        <p className="mt-1.5 text-fog first-letter:uppercase">{nota}</p>
        <p className="mt-2 text-sm text-fog">{pago}</p>
      </div>
      <Button href={enlace ?? agendarCon(tipo)} size="lg" className="shrink-0">
        {boton}
      </Button>
    </div>
  );
}

/* ── Adicional: panel ─────────────────────────────────────────────────── */

export function AddonCallout({ etiqueta, titulo, texto, ejemplo }: { etiqueta: string; titulo: string; texto: string; ejemplo: string }) {
  return (
    <section aria-labelledby="adicional" className="py-6 sm:py-10">
      <Container>
        {/* Las piezas entran una tras otra mientras se baja y se devuelven al subir (.v2-escalera, D-223) */}
        <div className="v2-card v2-escalera grid gap-8 p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-12 lg:p-10">
          <div className="max-lg:px-1">
            <Titulo id="adicional" texto={titulo} />
            <Entrada etiqueta={etiqueta} texto={texto} className="mt-4 max-w-md" />
          </div>
          <EditorEjemplo titulo={ejemplo} />
        </div>
      </Container>
    </section>
  );
}

/* ── Auditoría gratis (D-227) ─────────────────────────────────────────── */

/** Franja para quien ya tiene página: lleva a /agendar con la auditoría elegida. */
export function AuditoriaGratis() {
  return (
    <section aria-labelledby="auditoria" className="py-6 sm:py-10">
      <Container>
        <div className="v2-card flex flex-col gap-7 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:p-10">
          <div className="max-w-2xl">
            <Titulo id="auditoria" texto={auditoria.titulo} />
            <p className="mt-4 max-w-xl text-v2-lead text-fog">{auditoria.texto}</p>
          </div>
          <Button href={auditoria.enlace} size="lg" variant="secondary" className="shrink-0">
            {auditoria.boton}
          </Button>
        </div>
      </Container>
    </section>
  );
}

/* ── Casos ────────────────────────────────────────────────────────────── */

export function CaseCard({
  proyecto,
  frase,
  sizes,
  nivel = "h3",
  priority = false,
  enlace = true,
}: {
  proyecto: Proyecto;
  /** false = tarjeta sin enlace a la ficha (landings de campaña, D-190). */
  enlace?: boolean;
  frase?: string;
  sizes?: string;
  /** Nivel del título: h2 si la tarjeta va justo debajo del h1 (orden de encabezados). */
  nivel?: "h2" | "h3";
  /** La primera tarjeta visible al abrir la página es el LCP: se precarga. */
  priority?: boolean;
}) {
  const Nivel = nivel;
  const clases = "flex h-full flex-col";
  const vista = (
    <ProjectPreview
      proyecto={proyecto}
      priority={priority}
      sizes={sizes ?? "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"}
    />
  );
  const cuerpo = (
    <>
      {enlace ? (
        <HoverCapsule className="v2-frame aspect-[16/10]">{vista}</HoverCapsule>
      ) : (
        <div className="v2-frame relative aspect-[16/10]">{vista}</div>
      )}
      <div className="flex flex-1 flex-col pt-5">
                <Nivel className="text-v2-h3 text-white">{proyecto.nombre}</Nivel>
        <p className="text-fog-dim">{proyecto.etiqueta}</p>
        <p className="mt-3 max-w-xl flex-1 text-fog">{frase ?? proyecto.frase}</p>
        {enlace && (
          <span className="mt-4 w-fit font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors group-hover:text-lime">
            Ver caso
          </span>
        )}
      </div>
    </>
  );
  return (
    <article className="group h-full">
      {enlace ? (
        <Link href={`/portafolio/${proyecto.slug}`} className={clases}>
          {cuerpo}
        </Link>
      ) : (
        <div className={clases}>{cuerpo}</div>
      )}
    </article>
  );
}

export function CasesSection({
  titulo,
  boton,
  items,
  sinEnlaces = false,
}: {
  titulo: string;
  boton: string;
  items: { slug: string; frase: string }[];
  /** Landings de campaña (D-190): sin botón al portafolio ni enlaces a las fichas. */
  sinEnlaces?: boolean;
}) {
  return (
    <section id="casos" aria-labelledby="casos-titulo" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeader
          id="casos-titulo"
          title={titulo}
          action={
            sinEnlaces ? undefined : (
              <Button href="/portafolio" variant="secondary">
                {boton}
              </Button>
            )
          }
        />
        <div className={cn("mt-10 grid gap-x-6 gap-y-12", items.length > 1 ? "sm:grid-cols-2" : "max-w-3xl", items.length > 2 && "lg:grid-cols-3")}>
          {items.map((c, i) => (
            <Reveal key={c.slug} delay={i * 80} className="h-full">
              <CaseCard proyecto={porSlug(c.slug)} frase={c.frase} enlace={!sinEnlaces} sizes={items.length > 1 ? undefined : "(min-width: 800px) 750px, 100vw"} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
