import Reveal from "@/components/Reveal";
import BotonWhatsapp from "./BotonWhatsapp";
import { Button } from "./Button";
import { Foto, type FotoDef } from "./Foto";
import { Check } from "./iconos";
import { Assurances } from "./Pricing";
import { Container, SectionHeader } from "./primitives";
import { agendarCon } from "./ServiceSections";
import type { Incluye } from "@/content/servicios";
import { AGENDAR_REUNION, type PaginaWhatsapp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

// Secciones de las páginas por servicio (D-210, D-211): tienda, páginas web, empresas y sistemas.
// Dos botones en cada llamado: «Cotizar por WhatsApp» (principal, lima) y «Agendar reunión» (secundario).
// Componentes de servidor; solo el botón de WhatsApp hidrata (para medir el clic).

/** Los dos caminos del sitio, siempre en el mismo orden. */
export function DosBotones({ pagina, tipo, lugar, className }: { pagina: PaginaWhatsapp; tipo?: string; lugar: string; className?: string }) {
  return (
    <div className={cn("flex flex-col items-stretch gap-3 sm:flex-row", className)}>
      <BotonWhatsapp pagina={pagina} lugar={lugar} />
      <Button href={agendarCon(tipo)} size="lg" variant="secondary" className="v2-segundo">
        {AGENDAR_REUNION}
      </Button>
    </div>
  );
}

/** Precio, forma de pago y plazo, con chulo: debajo de los botones de la portada. */
export function DatosClave({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("mx-auto mt-6 flex w-fit flex-col items-start gap-x-4 gap-y-2 text-sm text-fog sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center", className)}>
      {items.map((d, i) => (
        <li key={d} className={cn("flex items-center gap-2", i === 0 && "font-semibold text-white")}>
          <Check aria-hidden className="h-4 w-4 text-lime" />
          {d}
        </li>
      ))}
    </ul>
  );
}

/* ── Primer pantallazo ────────────────────────────────────────────────── */

export function HeroServicio({
  etiqueta,
  titulo,
  tituloSigue,
  texto,
  datos,
  pagina,
  tipo,
  foto,
}: {
  etiqueta: string;
  titulo: string;
  /** Segunda frase del título, en lima. */
  tituloSigue?: string;
  texto: string;
  /** Precio, forma de pago y plazo: lo que la persona quiere saber antes de escribir. */
  datos: string[];
  pagina: PaginaWhatsapp;
  tipo: string;
  foto: FotoDef;
}) {
  return (
    <section className="pb-16 pt-28 sm:pb-24 sm:pt-36">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className="text-sm font-medium text-fog sm:text-base">{etiqueta}</p>
          {/* El h1 no se anima: es el LCP */}
          <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.2rem,6.4vw,4rem)] font-bold leading-[1] tracking-display text-white">
            {titulo}
            {tituloSigue && <span className="text-lime"> {tituloSigue}</span>}
          </h1>
          <p className="mt-6 max-w-xl text-v2-lead text-fog">{texto}</p>
          <DosBotones pagina={pagina} tipo={tipo} lugar="inicio" className="mt-8" />
          <DatosClave items={datos} className="!mx-0 sm:!justify-start" />
        </div>
        <Reveal variant="blur">
          <Foto foto={foto} priority sizes="(min-width: 1024px) 560px, 92vw" className="aspect-square lg:aspect-[5/6]" />
        </Reveal>
      </Container>
    </section>
  );
}

/* ── Comparación (la última columna es la nuestra) ────────────────────── */

/**
 * Tabla blanca sobre fondo oscuro (D-219, pedido de Sergio): la nuestra es la columna negra con el
 * encabezado lima. En celular cada fila se abre en bloque y nuestra respuesta va en una barra negra.
 */
export function Comparacion({
  titulo,
  texto,
  empiezas,
  creces,
  columnas,
  filas,
  nota,
}: {
  titulo: string;
  texto?: string;
  /** Dos respuestas cortas antes de la tabla (tienda virtual). */
  empiezas?: { titulo: string; texto: string };
  creces?: { titulo: string; texto: string };
  columnas: string[];
  filas: { que: string; valores: string[] }[];
  nota?: string;
}) {
  const nuestra = columnas.length - 1;
  const respuestas = [empiezas, creces].filter((x) => x !== undefined);
  return (
    <section aria-labelledby="comparacion" className="py-20 sm:py-28">
      <Container>
        <SectionHeader id="comparacion" title={titulo} subtitle={texto} />
        {respuestas.length > 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 sm:gap-10">
            {respuestas.map((x) => (
              <div key={x.titulo}>
                <h3 className="font-display text-lg font-bold tracking-heading text-white">{x.titulo}</h3>
                <p className="mt-1.5 max-w-md leading-relaxed text-fog">{x.texto}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 overflow-hidden rounded-[28px] bg-white p-3 text-ink sm:mt-14 sm:rounded-[36px] sm:p-4">
          <table className="block w-full border-separate border-spacing-0 text-left sm:table sm:table-fixed">
            <caption className="sr-only">{titulo}</caption>
            <thead className="sr-only sm:not-sr-only sm:table-header-group">
              <tr>
                <th scope="col" className="w-[24%] p-6">
                  <span className="sr-only">Qué comparar</span>
                </th>
                {columnas.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={cn("px-6 py-6 align-bottom font-display text-xl font-bold leading-tight tracking-heading lg:text-2xl", i === nuestra && "rounded-t-[24px] bg-ink text-lime")}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="block sm:table-row-group">
              {filas.map((f, k) => {
                const ultima = k === filas.length - 1;
                return (
                  <tr key={f.que} className="block px-2 py-5 [&:not(:first-child)]:border-t [&:not(:first-child)]:border-ink/10 sm:table-row sm:p-0">
                    <th scope="row" className="block pb-3 font-display text-lg font-bold tracking-heading sm:table-cell sm:border-t sm:border-ink/10 sm:p-6 sm:align-top sm:font-body sm:text-base sm:font-semibold sm:tracking-normal">
                      {f.que}
                    </th>
                    {f.valores.map((v, i) => (
                      <td
                        key={i}
                        className={cn(
                          "block sm:table-cell sm:border-t sm:p-6 sm:align-top sm:leading-relaxed",
                          i === nuestra
                            ? cn("mt-2 rounded-[18px] bg-ink px-4 py-3 font-semibold text-white sm:mt-0 sm:rounded-none sm:border-white/16", ultima && "sm:rounded-b-[24px]")
                            : "px-4 py-1.5 text-grafito sm:border-ink/10"
                        )}
                      >
                        <span aria-hidden className={cn("block text-[13px] font-medium sm:hidden", i === nuestra ? "text-lime" : "text-ink")}>
                          {columnas[i]}
                        </span>
                        {v}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {nota && <p className="mt-4 text-sm text-fog-dim">{nota}</p>}
      </Container>
    </section>
  );
}

/* ── Qué incluye, con fotos ───────────────────────────────────────────── */

/**
 * D-219: reemplaza las ilustraciones SVG de «qué incluye». Los puntos que tienen foto van en tarjetas
 * grandes; los demás, en una lista corta debajo. El orden de los textos aprobados no cambia de dato.
 */
export function IncluyeConFotos({ id = "incluye", titulo, items, fotos }: { id?: string; titulo: string; items: Incluye[]; fotos: Record<string, FotoDef> }) {
  const conFoto = Object.keys(fotos).flatMap((k) => items.filter((i) => i.icono === k));
  const resto = items.filter((i) => !fotos[i.icono]);
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <h2 id={`${id}-titulo`} className="max-w-3xl font-display text-v2-h2 font-bold tracking-heading text-white">
          {titulo}
        </h2>
        <ul className="mt-10 grid gap-x-6 gap-y-12 sm:mt-14 md:grid-cols-2">
          {conFoto.map((it) => (
            <Reveal as="li" key={it.titulo}>
              <Foto foto={fotos[it.icono]} className="aspect-square" />
              <h3 className="mt-6 font-display text-2xl font-bold tracking-heading text-white sm:text-3xl">{it.titulo}</h3>
              <p className="mt-2 max-w-md text-lg leading-relaxed text-fog">{it.texto}</p>
            </Reveal>
          ))}
        </ul>
        <ul className="mt-16 grid gap-x-10 border-t border-white/16 pt-2 sm:grid-cols-2 lg:grid-cols-3">
          {resto.map((it) => (
            <li key={it.titulo} className="py-6">
              <h3 className="font-display text-xl font-bold tracking-heading text-white">{it.titulo}</h3>
              <p className="mt-1.5 max-w-sm leading-relaxed text-fog">{it.texto}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ── Precio y garantías ───────────────────────────────────────────────── */

export function PrecioServicio({
  antes,
  precio,
  iva,
  texto,
  garantias,
  pagina,
  tipo,
}: {
  /** Lo que va antes del precio: «Tu tienda virtual, desde». */
  antes: string;
  precio: string;
  iva: string;
  texto: string;
  garantias: { tipo: string; titulo: string; cifra: string; texto: string }[];
  pagina: PaginaWhatsapp;
  tipo: string;
}) {
  return (
    <section id="precio" aria-labelledby="precio-titulo" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="v2-destacada grid gap-8 rounded-card p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-14">
            <div>
              <h2 id="precio-titulo" className="font-display font-extrabold tracking-display text-white">
                <span className="block text-v2-h3 font-bold tracking-heading">{antes}</span>
                <span className="mt-2 block text-[clamp(2.6rem,9vw,4.5rem)] leading-none">{precio}</span>
              </h2>
              <p className="mt-2 text-sm font-semibold text-white">{iva}</p>
              <p className="mt-4 max-w-xl text-fog">{texto}</p>
            </div>
            <DosBotones pagina={pagina} tipo={tipo} lugar="precio" className="lg:flex-col" />
          </div>
        </Reveal>
        <Assurances className="mt-4" items={garantias} />
      </Container>
    </section>
  );
}

/* ── Lista de puntos a dos columnas: sistemas y «por qué nosotros» del Inicio ──────────────────────────────────── */

export function ListaPuntos({ id = "opciones", titulo, items }: { id?: string; titulo: string; items: { titulo: string; texto: string }[] }) {
  return (
    <section aria-labelledby={id} className="py-20 sm:py-28">
      <Container>
        <SectionHeader id={id} title={titulo} />
        <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal as="li" key={it.titulo} delay={(i % 2) * 70} className="border-t border-white/10 py-6">
              <h3 className="font-display text-xl font-bold tracking-heading text-white">{it.titulo}</h3>
              <p className="mt-1.5 max-w-md leading-relaxed text-fog">{it.texto}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
