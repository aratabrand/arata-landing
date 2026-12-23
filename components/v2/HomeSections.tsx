import Reveal from "@/components/Reveal";
import { Container, SectionHeader } from "./primitives";
import ScrollPaint from "./ScrollPaint";
import ServicesBento from "./ServicesBento";
import { pasos, problema, prueba, servicios } from "@/content/inicio";

// Secciones del Inicio v2.

/**
 * Franja de prueba (D-094): logos de los clientes que pasan solos, en bucle, con los
 * bordes difuminados contra el fondo para que no se note dónde empieza ni termina.
 * Todos los logos viven en la misma caja (alto y ancho fijos, object-contain): misma
 * proporción visual aunque cada logo tenga su forma. Solo CSS (transform); se pausa al
 * pasar el mouse y con movimiento reducido queda quieto.
 */
export function ProofStrip() {
  // Se repite la lista para que la tira sea más ancha que cualquier pantalla y el
  // bucle (-50 %) quede continuo. La primera copia es la que leen los lectores de pantalla.
  const tanda = [...prueba.logos, ...prueba.logos, ...prueba.logos];
  return (
    <section aria-label={prueba.titulo} className="border-y border-white/6 py-10">
      <Container>
        <p className="text-center text-sm text-fog-dim">{prueba.titulo}</p>
      </Container>
      <div className="v2-marquee mt-7 overflow-hidden">
        <ul className="v2-marquee-track flex w-max items-center">
          {[0, 1].map((copia) =>
            tanda.map((l, k) => (
              <li
                key={`${copia}-${k}`}
                aria-hidden={copia > 0 || k >= prueba.logos.length}
                className="mx-4 flex h-12 w-36 shrink-0 items-center justify-center sm:mx-7 sm:w-44"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={l.src}
                  alt={copia > 0 || k >= prueba.logos.length ? "" : l.nombre}
                  width={l.ancho}
                  height={l.alto}
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-contain opacity-80 transition-opacity duration-300 hover:opacity-100"
                />
              </li>
            ))
          )}
        </ul>
      </div>
    </section>
  );
}


type ProblemaItem = { icono: string; titulo?: string; texto: string };

/** Problema (D-220): título a la izquierda y la lista con líneas finas; sin tarjetas ni números. */
export function ProblemSection({
  id = "problema",
  titulo = problema.titulo,
  cierre = problema.cierre,
  items = problema.items,
}: { id?: string; titulo?: string; cierre?: string; items?: ProblemaItem[] } = {}) {
  return (
    <section aria-labelledby={id} className="py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 id={id} className="text-v2-h2 text-white">
            {titulo}
          </h2>
          {cierre && <p className="mt-4 max-w-md text-v2-lead text-fog">{cierre}</p>}
        </Reveal>

        <Reveal variant="right">
          <ul className="border-t border-white/12">
            {items.map((item) => (
              <li key={item.texto} className="border-b border-white/12 py-5">
                {item.titulo && <h3 className="text-v2-h3 text-white">{item.titulo}</h3>}
                <p className={item.titulo ? "mt-1.5 text-fog" : "text-v2-lead text-white"}>{item.texto}</p>
              </li>
            ))}
          </ul>
        </Reveal>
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

/**
 * Cómo trabajamos (D-067): la línea y los pasos se pintan de lima con el scroll.
 * Escritorio horizontal, celular vertical (no cambia la orientación).
 * Todo sale de `--p` (ScrollPaint): transform en la línea, opacidad en cada paso.
 */
type Paso = { titulo: string; texto: string; marca?: string };

export function StepsSection({
  id = "como",
  titulo = pasos.titulo,
  texto,
  items = pasos.items,
}: { id?: string; titulo?: string; texto?: string; items?: Paso[] } = {}) {
  const tramos = items.length - 1;
  // En escritorio la línea va del centro del primer círculo al del último.
  const largo = `calc(${((tramos / items.length) * 100).toFixed(2)}% + 0.6rem)`;
  // Un paso se enciende cuando la línea llega a él: opacidad 0 → 1 en el último cuarto de su tramo.
  const encendido = (i: number) => `clamp(0, calc((var(--p) * ${tramos} - ${i}) * 4 + 1), 1)`;
  return (
    <section aria-labelledby={id} className="py-20 sm:py-28">
      <Container>
        <SectionHeader id={id} title={titulo} subtitle={texto} />
        <ScrollPaint
          as="ol"
          className="relative mt-12 grid gap-8 lg:grid-flow-col lg:auto-cols-fr lg:gap-8"
        >
          {/* Línea horizontal (escritorio): del centro del primer círculo al del último */}
          <span aria-hidden className="absolute left-[1.125rem] top-[1.125rem] hidden h-px bg-white/10 lg:block" style={{ width: largo }} />
          <span
            aria-hidden
            className="absolute left-[1.125rem] top-[1.125rem] hidden h-[2px] origin-left bg-lime lg:block"
            style={{ width: largo, transform: "scaleX(var(--p))" }}
          />
          {/* Línea vertical (celular) */}
          <span aria-hidden className="absolute bottom-6 left-[1.125rem] top-4 w-px bg-white/10 lg:hidden" />
          <span
            aria-hidden
            className="absolute bottom-6 left-[1.125rem] top-4 w-[2px] origin-top bg-lime lg:hidden"
            style={{ transform: "scaleY(var(--p))" }}
          />

          {items.map((p, i) => (
            <li key={p.titulo} className="relative flex gap-4 lg:flex-col lg:gap-5">
              <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-surface-2 font-display text-sm font-medium text-fog">
                {p.marca ?? i + 1}
                {/* versión encendida: círculo lima con número ink */}
                <span
                  aria-hidden
                  className="absolute inset-[-1px] flex items-center justify-center rounded-full bg-lime text-ink"
                  style={{ opacity: encendido(i) }}
                >
                  {p.marca ?? i + 1}
                </span>
              </span>
              <div className="pb-1">
                <h3 className="text-v2-h3 text-white">{p.titulo}</h3>
                <p className="mt-2 max-w-md text-fog">{p.texto}</p>
              </div>
            </li>
          ))}
        </ScrollPaint>
      </Container>
    </section>
  );
}
