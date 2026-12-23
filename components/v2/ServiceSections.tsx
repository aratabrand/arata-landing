import Link from "next/link";
import { ArrowRight, Check } from "./iconos";
import Reveal from "@/components/Reveal";
import { GridBackground } from "@/components/ui/grid-background";
import { Button } from "./Button";
import { Badge, Container, Eyebrow, Glow, SectionHeader, Acento, ENLACE_TEXTO } from "./primitives";
import ProjectPreview from "./ProjectPreview";
import Spotlight from "./Spotlight";
import HoverCapsule from "./HoverCapsule";
import { Assurances } from "./Pricing";
import { AGENDAR } from "@/content/inicio";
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
      <Glow className="left-1/2 top-[-18rem] h-[44rem] w-[64rem] -translate-x-1/2" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="text-center lg:text-left">
          <div className="animate-fade-up">
            <Badge live>{etiqueta}</Badge>
          </div>
          {/* El h1 no se anima: es el LCP (04-sistema-de-diseno.md §12) */}
          <h1 className="mx-auto mt-6 max-w-2xl font-display text-[clamp(2rem,6.4vw,3.6rem)] font-extrabold leading-[1.02] tracking-display text-white lg:mx-0">
            {titulo}
          </h1>
          <p className="mx-auto mt-6 max-w-xl animate-fade-up text-v2-lead text-fog [animation-delay:80ms] lg:mx-0">{texto}</p>
          <div className="mt-8 flex animate-fade-up flex-col items-stretch gap-3 [animation-delay:140ms] sm:flex-row sm:justify-center lg:justify-start">
            <Button href={enlace ?? agendarCon(tipo)} size="lg" arrow>
              {cta}
            </Button>
            <Button href="#casos" size="lg" variant="secondary">
              {ctaSecundario}
            </Button>
          </div>
        </div>

        {/* Dos trabajos reales del servicio, enmarcados y superpuestos */}
        <div className="relative mx-auto w-full max-w-xl animate-fade-up [animation-delay:120ms] lg:max-w-none">
          <Glow className="left-1/2 top-1/2 h-[24rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 opacity-80" />
          <div className="relative pb-[18%] pr-[14%]">
            <div className="v2-card relative p-1.5 shadow-2xl">
              <div className="v2-frame aspect-[16/10]">
                <ProjectPreview proyecto={a} priority sizes="(min-width: 1024px) 480px, 86vw" />
              </div>
            </div>
            {b && (
              <div className="absolute bottom-0 right-0 w-[52%] rotate-[3deg]">
                <div className="v2-card p-1.5 shadow-2xl">
                  <div className="v2-frame aspect-[16/10]">
                    <ProjectPreview proyecto={b} sizes="(min-width: 1024px) 260px, 46vw" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ── Para quién es ────────────────────────────────────────────────────── */

export function ForWhoSection({
  titulo,
  items,
  pie,
}: {
  titulo: string;
  items: string[];
  /** Para quien no es: lo lleva al servicio que sí le sirve. */
  pie?: { texto: string; enlace: string; href: string };
}) {
  return (
    <section aria-labelledby="para-quien" className="py-20 sm:py-24">
      <Container>
        <SectionHeader id="para-quien" title={titulo} />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {items.map((t, i) => (
            <Reveal as="li" key={t} delay={i * 70} className="h-full">
              <div className="v2-card flex h-full gap-4 !rounded-frame p-5">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" />
                <p className="leading-relaxed text-white">{t}</p>
              </div>
            </Reveal>
          ))}
        </ul>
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

/* ── Qué incluye (grilla de valor apilado) ───────────────────────────── */


export function IncludesSection({
  id,
  titulo,
  items,
  pie,
  conRejilla = false,
}: {
  id: string;
  titulo: string;
  items: Incluye[];
  pie?: React.ReactNode;
  conRejilla?: boolean;
}) {
  return (
    <section aria-labelledby={id} className="relative isolate py-20 sm:py-28">
      {conRejilla && <GridBackground orb="50% 45%" />}
      <Container>
        <SectionHeader id={id} title={titulo} />
        {/* 8 ítems → 4 columnas; 10 → 5 (sin filas a medias) */}
        <ul className={cn("mt-10 grid gap-3 sm:grid-cols-2", items.length % 5 === 0 ? "lg:grid-cols-5" : "lg:grid-cols-4")}>
          {items.map((it, i) => {
            const clave = it.icono === "velocidad";
            return (
              <Reveal as="li" key={it.titulo} delay={(i % 4) * 70} className="h-full">
                <Spotlight
                  className={cn("h-full p-5", clave && "border-lime/30")}
                >
                  {/* D-147: número en vez de ícono */}
                  <span aria-hidden className={cn("font-display text-sm font-bold tabular-nums", clave ? "text-lime" : "text-fog-dim")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold tracking-heading text-white">{it.titulo}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fog">{it.texto}</p>
                </Spotlight>
              </Reveal>
            );
          })}
        </ul>
        {pie}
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
        <p className="font-display text-[2rem] font-extrabold leading-none tracking-display text-lime">
          {precio}{" "}
          {antes && (
            <>
              <span className="sr-only">, antes </span>
              <s className="font-sans text-lg font-semibold tracking-normal text-fog-dim">{antes}</s>{" "}
            </>
          )}
          <span className="font-sans text-base font-normal tracking-normal text-fog">· {nota}</span>
        </p>
        <p className="mt-2 text-sm text-fog">{pago}</p>
      </div>
      <Button href={enlace ?? agendarCon(tipo)} size="lg" arrow className="shrink-0">
        {boton}
      </Button>
    </div>
  );
}

/* ── Adicional: panel ─────────────────────────────────────────────────── */

export function AddonCallout({ etiqueta, titulo, texto }: { etiqueta: string; titulo: string; texto: string }) {
  return (
    <section aria-labelledby="adicional" className="py-6 sm:py-10">
      <Container>
        <Reveal>
          <div
            className="v2-glass flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8"
            style={{ ["--glow" as string]: "rgba(125,83,255,0.35)" }}
          >
            <div className="flex-1">
              <Eyebrow>{etiqueta}</Eyebrow>
              <h2 id="adicional" className="mt-3 font-display text-v2-h3 font-bold tracking-heading text-white">
                {titulo}
              </h2>
              <p className="mt-2 max-w-2xl text-fog">{texto}</p>
            </div>
          </div>
        </Reveal>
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
  const Titulo = nivel;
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
      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <p className="text-xs font-semibold text-fog">{proyecto.etiqueta}</p>
        <Titulo className="mt-1.5 font-display text-xl font-bold tracking-heading text-white">{proyecto.nombre}</Titulo>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-fog">{frase ?? proyecto.frase}</p>
        {enlace && (
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors group-hover:text-lime">
            Ver caso
            <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        )}
      </div>
    </>
  );
  return (
    <Spotlight as="article" className="group h-full p-2">
      {enlace ? (
        <Link href={`/portafolio/${proyecto.slug}`} className={clases}>
          {cuerpo}
        </Link>
      ) : (
        <div className={clases}>{cuerpo}</div>
      )}
    </Spotlight>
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
        <div className={cn("mt-10 grid gap-4", items.length > 1 ? "sm:grid-cols-2" : "max-w-3xl", items.length > 2 && "lg:grid-cols-3")}>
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

/* ── Tu Negocio en Orden (sistema a medida) ──────────────────────────── */

export function CustomSystemSection({
  etiqueta,
  titulo,
  intro,
  items,
  cierreFuerte,
  cierre,
  boton,
}: {
  etiqueta: string;
  titulo: string;
  intro: string;
  items: { titulo: string; texto: string }[];
  cierreFuerte: string;
  cierre: string;
  boton: string;
}) {
  return (
    <section aria-labelledby="sistema" className="py-20 sm:py-28">
      <Container>
        <div className="grid gap-10 rounded-[28px] border border-white/8 bg-surface-1 p-6 sm:p-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <Reveal>
            <Eyebrow>{etiqueta}</Eyebrow>
            <h2 id="sistema" className="mt-3 font-display text-v2-h2 font-bold tracking-heading text-white">
              <Acento texto={titulo} />
            </h2>
            <p className="mt-4 text-v2-lead text-fog">{intro}</p>
            <p className="mt-8 text-fog">
              <strong className="font-semibold text-white">{cierreFuerte}</strong> {cierre}
            </p>
            <div className="mt-8">
              <Button href={agendarCon("sistema")} size="lg" variant="secondary" arrow>
                {boton}
              </Button>
            </div>
          </Reveal>
          <Reveal variant="right">
            <ul className="space-y-2">
              {items.map((it) => (
                <li key={it.titulo} className="flex items-start gap-4 rounded-frame border border-white/6 bg-noche/60 p-4">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-fog" />
                  <p className="text-fog">
                    <span className="font-semibold text-white">{it.titulo}</span>
                    {it.texto && `: ${it.texto}`}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
