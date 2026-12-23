import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import BotonWhatsapp from "./BotonWhatsapp";
import { Button } from "./Button";
import { Foto, type FotoDef } from "./Foto";
import { Portada } from "./Portada";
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

/* ── Primer pantallazo ────────────────────────────────────────────────── */

export function HeroServicio({
  etiqueta,
  titulo,
  tituloSigue,
  texto,
  datos,
  pagina,
  tipo,
  forma,
  vista,
}: {
  etiqueta: string;
  titulo: string;
  tituloSigue?: string;
  texto: string;
  /** Precio, forma de pago y plazo: lo que la persona quiere saber antes de escribir. */
  datos: string[];
  pagina: PaginaWhatsapp;
  tipo: string;
  forma: "lado" | "abajo";
  vista: ReactNode;
}) {
  return (
    <Portada
      forma={forma}
      titulo={titulo}
      sigue={tituloSigue}
      apertura={etiqueta}
      texto={texto}
      datos={datos}
      botones={<DosBotones pagina={pagina} tipo={tipo} lugar="inicio" />}
      vista={vista}
    />
  );
}

/* ── Comparación (la última columna es la nuestra) ────────────────────── */

/**
 * Tabla sobre negro (D-220; antes blanca, D-219): líneas finas y nuestra columna un paso más clara, con el
 * nombre en lima. En celular cada fila se abre en bloque y nuestra respuesta va en una barra.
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
                <h3 className="text-v2-h3 text-white">{x.titulo}</h3>
                <p className="mt-1.5 max-w-md text-fog">{x.texto}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 sm:mt-14">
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
                    className={cn("px-6 py-6 align-bottom text-base font-medium text-fog", i === nuestra && "rounded-t-card bg-surface-2 text-lime")}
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
                  <tr key={f.que} className="block border-t border-white/12 py-6 sm:table-row sm:p-0">
                    <th scope="row" className="block pb-3 text-base font-medium text-white sm:table-cell sm:border-t sm:border-white/12 sm:py-6 sm:pl-0 sm:pr-6 sm:align-top">
                      {f.que}
                    </th>
                    {f.valores.map((v, i) => (
                      <td
                        key={i}
                        className={cn(
                          "block sm:table-cell sm:border-t sm:border-white/12 sm:p-6 sm:align-top",
                          i === nuestra
                            ? cn("mt-3 rounded-frame bg-surface-2 px-4 py-3 text-white sm:mt-0 sm:rounded-none", ultima && "sm:rounded-b-card")
                            : "py-1.5 text-fog"
                        )}
                      >
                        <span aria-hidden className={cn("block text-sm sm:hidden", i === nuestra ? "text-lime" : "text-fog-dim")}>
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
        <h2 id={`${id}-titulo`} className="max-w-3xl text-v2-h2 text-white">
          {titulo}
        </h2>
        <ul className="mt-10 grid gap-x-6 gap-y-12 sm:mt-14 md:grid-cols-2">
          {conFoto.map((it) => (
            <Reveal as="li" key={it.titulo}>
              <Foto foto={fotos[it.icono]} className="aspect-[4/3]" />
              <h3 className="mt-5 text-v2-h3 text-white">{it.titulo}</h3>
              <p className="mt-1.5 max-w-md text-fog">{it.texto}</p>
            </Reveal>
          ))}
        </ul>
        <ul className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {resto.map((it) => (
            <li key={it.titulo} className="border-t border-white/12 py-6">
              <h3 className="text-base text-white">{it.titulo}</h3>
              <p className="mt-1.5 max-w-sm text-fog">{it.texto}</p>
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
              <h2 id="precio-titulo">
                <span className="block text-v2-h3 text-white">{antes}</span>
                <span className="mt-3 block text-v2-hero text-white">{precio}</span>
              </h2>
              <p className="mt-2 text-sm text-fog-dim">{iva}</p>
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
              <h3 className="text-base text-white">{it.titulo}</h3>
              <p className="mt-1.5 max-w-md text-fog">{it.texto}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
