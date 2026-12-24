import Titulo from "@/components/v2/Titulo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "@/components/v2/iconos";
import Ring from "@/components/Ring";
import Reveal from "@/components/Reveal";
import { CtaCard, FaqSection } from "@/components/v2/Closing";
import { StepsSection } from "@/components/v2/HomeSections";
import { Container } from "@/components/v2/primitives";
import { clasesBoton } from "@/components/v2/Button";
import Resena from "@/components/v2/Resena";
import ProjectPreview from "@/components/v2/ProjectPreview";
import { cn } from "@/lib/utils";
import { casoTextos as t, proyectos } from "@/content/proyectos";
import { paginasWeb } from "@/content/paginas-web";
import { catalogos } from "@/content/servicios";
import JsonLd from "@/components/JsonLd";
import { paginaV2 } from "@/lib/seo";
import { caso, migas, preguntas } from "@/lib/schema";
import { INICIO } from "@/content/inicio";

// Caso de estudio — estructura 02-arquitectura.md §3.5, copy 03-copy.md.
// Regla: el resultado se dice como pasó. Si no hay dato, la sección no aparece.

export const dynamicParams = false;
export function generateStaticParams() {
  return proyectos.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = proyectos.find((x) => x.slug === slug);
  if (!p) return {};
  return paginaV2({
    path: `/portafolio/${p.slug}`,
    title: p.meta?.title ?? `${p.nombre} · Caso de Arata San`,
    description: p.meta?.description ?? p.titulo,
    image: `/og/og-caso-${p.slug}.png`,
    imageAlt: `${p.nombre}: ${p.titulo}`,
  });
}

export default async function Caso({ params }: Props) {
  const { slug } = await params;
  const i = proyectos.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = proyectos[i];
  const sig = proyectos[(i + 1) % proyectos.length];
  // D-082: con "fuerte" no se muestra la velocidad en celular (debajo de la garantía de 90) hasta optimizar.
  const completo = p.puntajes?.mostrar === "todo";
  // Datos del cliente: solo los que existen (no se inventan)
  const ficha = (
    [
      [t.ficha.sector, p.ficha.sector],
      [t.ficha.ciudad, p.ficha.ciudad],
      [t.ficha.servicios, p.ficha.servicios],
      [t.ficha.duracion, p.ficha.duracion],
    ] as const
  ).filter((x): x is [string, string] => !!x[1]);
  // Proceso: el real del proyecto si Sergio lo contó; si no, el estándar de su servicio (aprobado)
  const estandar = p.servicio === "pagina" ? paginasWeb.dias.items : catalogos.proceso.items;
  const faq = p.servicio === "pagina" ? paginasWeb.faq.items : catalogos.faq.items;

  return (
    <>
      <JsonLd
        data={[
          caso(p),
          migas([{ nombre: "Inicio", path: INICIO }, { nombre: "Portafolio", path: "/portafolio" }, { nombre: p.nombre, path: `/portafolio/${p.slug}` }]),
          preguntas(faq),
        ]}
      />
      {/* Hero del caso */}
      <section className="relative overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-32">
        <Container className="relative">
          {/* Volver: flecha visible (no todos usan la miga de pan) */}
          <Link
            href="/portafolio"
            className="group -ml-1 inline-flex h-11 items-center gap-2 rounded-full pl-1 pr-3 text-sm font-medium text-fog transition-colors hover:text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-surface-1 transition-colors group-hover:border-white/20">
              <ArrowLeft aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            </span>
            {t.volver}
          </Link>
          <h1 className="mt-6 max-w-4xl text-v2-hero text-white">
            {p.titulo}
          </h1>
          <p className="mt-6 text-v2-lead text-fog">
            <span className="text-white">{p.nombre}.</span> {p.etiqueta}
          </p>
          <div className="mt-8">
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={clasesBoton({ variant: "secondary", size: "lg" })}
            >
              {t.verSitio}
            </a>
          </div>

          {/* Datos del cliente (Sector · Ciudad · Servicios · Duración) */}
          <div className="v2-tabla mt-10">
            <p className="v2-tabla-franja" aria-hidden>
              <span>Ficha del proyecto</span>
              <span>{p.nombre}</span>
            </p>
            <dl className="v2-tabla-cuerpo px-4 sm:px-5">
              {ficha.map(([k, val]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 border-t border-white/8 py-4 first:border-t-0 sm:grid-cols-[14rem_1fr]">
                  <dt className="text-sm text-fog-dim sm:text-base">{k}</dt>
                  <dd className="text-white">{val}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="v2-frame mt-10 aspect-[16/10]">
            <ProjectPreview proyecto={p} priority sizes="(min-width: 1200px) 1150px, calc(100vw - 2rem)" />
          </div>
        </Container>
      </section>

      {/* Problema → solución → resultado */}
      <section aria-label="El caso" className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-3 lg:gap-8">
          <Reveal>
            <h2 className="text-v2-h3 text-white">{t.problema}</h2>
            <p className="mt-3 text-fog">{p.problema}</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="text-v2-h3 text-white">{t.solucion}</h2>
            <p className="mt-3 text-fog">{p.solucion}</p>
            <ul className="mt-5 space-y-2.5">
              {p.funciones.map((f) => (
                <li key={f} className="flex gap-3 text-fog">
                  <Check aria-hidden className="mt-1.5 h-4 w-4 shrink-0 text-lime" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          {(p.resultado || p.logra) && (
            <Reveal delay={160}>
              <div>
                <h2 className="text-v2-h3 text-white">
                  {p.resultado ? t.resultado : t.logra}
                </h2>
                <p className="mt-3 text-white">{p.resultado ?? p.logra}</p>
              </div>
            </Reveal>
          )}
        </Container>
      </section>

      {p.resena && <Resena titulo={t.resena} resena={p.resena} />}

      {/* Cómo fue el proceso (o, mientras no lo tengamos, cómo trabajamos un proyecto así) */}
      <StepsSection id="proceso" titulo={p.proceso ? t.proceso : t.procesoEstandar} items={p.proceso ?? estandar} />

      {/* Puntajes de Google del sitio en vivo (reemplaza la galería: la página ya se ve arriba y en vivo) */}
      {p.puntajes && (
        <section aria-labelledby="puntajes" className="py-16 sm:py-24">
          <Container>
            <div className="grid gap-8 rounded-card border border-white/8 bg-surface-1 p-6 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-12">
              <div>
                <Titulo id="puntajes" texto={t.puntajes.titulo} />
                <p className="mt-4 text-fog">{t.puntajes.texto}</p>
                <dl className="mt-8 grid grid-cols-2 gap-6">
                  {completo && (
                    <div className="border-t border-white/12 pt-4">
                      <dt className="text-xs text-fog-dim">{t.puntajes.abre}</dt>
                      <dd className="mt-1 text-v2-h2 text-white">{p.puntajes.abreEnCelular}</dd>
                      <dd className="text-xs text-fog-dim">{t.puntajes.celular.toLowerCase()}</dd>
                    </div>
                  )}
                  <div className="border-t border-white/12 pt-4">
                    <dt className="text-xs text-fog-dim">
                      {t.puntajes.rendimiento} · {t.puntajes.escritorio.toLowerCase()}
                    </dt>
                    <dd className="mt-1 text-v2-h2 text-white">
                      {p.puntajes.escritorio.rendimiento}
                      <span className="text-base font-medium text-fog-dim">/100</span>
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 text-xs text-fog-dim">
                  {t.puntajes.medido} {p.puntajes.fecha} · {new URL(p.url).hostname}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-fog">{t.puntajes.celular}</p>
                <div className="mt-4 flex flex-wrap justify-around gap-6">
                  {(
                    [
                      ["rendimiento", p.puntajes.celular.rendimiento],
                      ["accesibilidad", p.puntajes.celular.accesibilidad],
                      ["buenasPracticas", p.puntajes.celular.buenasPracticas],
                      ["seo", p.puntajes.celular.seo],
                    ] as const
                  )
                    .filter((x): x is [typeof x[0], number] => x[1] !== null && (completo || x[0] !== "rendimiento"))
                    .map(([k, val]) => (
                    <Ring
                      key={k}
                      value={val}
                      centerValue={val}
                      size={112}
                      stroke={9}
                      label={t.puntajes[k]}
                      arcColor={val >= 90 ? "#B6FF00" : "#A1A1AA"}
                    />
                  ))}
                </div>
                {p.puntajes.celular.seo === null && <p className="mt-6 text-sm text-fog-dim">{t.puntajes.sinSeo}</p>}
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Preguntas frecuentes del tipo de servicio (copy aprobado de cada página de servicio) */}
      <FaqSection titulo={p.servicio === "pagina" ? t.faqPagina : t.faqCatalogo} subtitulo="" items={faq} />

      {/* Siguiente proyecto */}
      <section aria-label={t.siguiente} className="pb-8">
        <Container>
          {/* Mismo marco de las tablas (D-221): dos casillas, el proyecto que sigue y todo el portafolio */}
          <div className="v2-tabla">
            <p className="v2-tabla-franja">
              <span>{t.siguiente}</span>
              <Link href="/portafolio" className="transition-colors hover:text-white">
                Ver todo
              </Link>
            </p>
            <Link href={`/portafolio/${sig.slug}`} className="v2-tabla-cuerpo group flex items-center justify-between gap-6 p-4 transition-colors hover:bg-surface-1 sm:p-5">
              <span>
                <span className="block text-v2-h3 text-white">{sig.nombre}</span>
                <span className="mt-1 block text-fog">{sig.frase}</span>
              </span>
              <span className="w-28 shrink-0 sm:w-44">
                <span className="v2-frame block aspect-[16/10]">
                  <ProjectPreview proyecto={sig} sizes="176px" />
                </span>
              </span>
            </Link>
          </div>
        </Container>
      </section>

      <CtaCard cta={t.cta} />
    </>
  );
}
