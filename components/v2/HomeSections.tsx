import Reveal from "@/components/Reveal";
import { Container, SectionHeader } from "./primitives";
import ServicesBento from "./ServicesBento";
import { hero, pasos, problema, prueba, servicios } from "@/content/inicio";

// Secciones del Inicio v2.

/** Cifras y logos en una sola franja (D-219): sin tarjetas ni bucle; son tres logos, no hace falta que pasen. */
export function ProofStrip() {
  return (
    <section aria-label={prueba.titulo} className="py-14 sm:py-20">
      <Container>
        <dl className="grid grid-cols-3 gap-x-5 gap-y-8 sm:gap-x-10">
          {hero.pruebas.map((p) => (
            <div key={p.texto} className="border-t border-white/12 pt-4 sm:pt-5">
              <dt className="sr-only">{p.texto}</dt>
              <dd>
                <span className="block whitespace-nowrap text-v2-h2 text-white">
                  {p.valor}
                  {p.sufijo}
                </span>
                <span className="mt-2 block max-w-[15rem] text-sm text-fog sm:text-base">{p.texto}</span>
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-14 flex flex-col gap-6 sm:mt-20 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
          <p className="text-fog">{prueba.titulo}</p>
          <ul className="grid grid-cols-3 items-center gap-6 sm:gap-14">
            {prueba.logos.map((l) => (
              <li key={l.nombre} className="flex h-10 items-center sm:h-12 sm:w-40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt={l.nombre} width={l.ancho} height={l.alto} decoding="async" className="h-full w-full object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

type ProblemaItem = { icono: string; titulo?: string; texto: string };

const MENSAJES = ["Hola, ¿precio?", "¿Lo tienes en negro?", "¿Y hacen envíos?"];

/** Problema (D-220): los mensajes de siempre en letra grande y, al lado, la lista. Sin foto de ambiente. */
export function ProblemSection({
  id = "problema",
  titulo = problema.titulo,
  cierre = problema.cierre,
  items = problema.items,
}: { id?: string; titulo?: string; cierre?: string; items?: ProblemaItem[] } = {}) {
  return (
    <section aria-labelledby={id} className="py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal>
          <ul aria-hidden className="flex flex-col items-start gap-3 sm:gap-4">
            {MENSAJES.map((m, i) => (
              <li key={m} className="v2-llega w-fit rounded-[28px] rounded-bl-md bg-surface-3 px-6 py-3.5 text-v2-h2 text-white sm:px-8 sm:py-5" style={{ ["--i" as string]: i }}>
                {m}
              </li>
            ))}
          </ul>
        </Reveal>
        <div>
          <h2 id={id} className="text-v2-h2 text-white">
            {titulo}
          </h2>
          <ul className="mt-8 border-t border-white/12">
            {items.map((item) => (
              <li key={item.texto} className="border-b border-white/12 py-4 sm:py-5">
                {item.titulo && <span className="block text-white">{item.titulo}</span>}
                <span className={item.titulo ? "block text-fog" : "block text-v2-lead text-white"}>{item.texto}</span>
              </li>
            ))}
          </ul>
          {cierre && <p className="mt-7 text-v2-lead text-fog">{cierre}</p>}
        </div>
      </Container>
    </section>
  );
}

/** Servicios: bento de diagramas vivos (D-065). */
export function ServicesSection() {
  return (
    <section aria-labelledby="servicios" className="py-20 sm:py-28">
      <Container>
        <SectionHeader id="servicios" title={servicios.titulo} />
        <div className="mt-12">
          <ServicesBento />
        </div>
      </Container>
    </section>
  );
}

type Paso = { titulo: string; texto: string; marca?: string };

/** Cómo trabajamos (D-219): título fijo a la izquierda y los pasos en filas. */
export function StepsSection({
  id = "como",
  titulo = pasos.titulo,
  texto,
  items = pasos.items,
}: { id?: string; titulo?: string; texto?: string; items?: Paso[] } = {}) {
  return (
    <section aria-labelledby={id} className="py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id={id} className="text-v2-h2 text-white">
            {titulo}
          </h2>
          {texto && <p className="mt-4 max-w-md text-v2-lead text-fog">{texto}</p>}
        </div>
        <ol className="border-t border-white/12">
          {items.map((p, i) => (
            <li key={p.titulo} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-white/12 py-6 sm:grid-cols-[5rem_1fr] sm:py-8">
              <span aria-hidden className="text-v2-h3 tabular-nums text-fog-dim">
                {p.marca ?? i + 1}
              </span>
              <div>
                <h3 className="text-v2-h3 text-white">{p.titulo}</h3>
                <p className="mt-1.5 max-w-lg text-fog">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
