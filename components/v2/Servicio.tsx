import Link from "next/link";
import Reveal from "@/components/Reveal";
import { GridBackground } from "@/components/ui/grid-background";
import BotonWhatsapp from "./BotonWhatsapp";
import { Button } from "./Button";
import { ArrowRight, Check, MessageCircle } from "./iconos";
import { Assurances } from "./Pricing";
import { Badge, Container, Glow, SectionHeader } from "./primitives";
import ProjectPreview from "./ProjectPreview";
import { agendarCon } from "./ServiceSections";
import { proyectos, type Proyecto } from "@/content/proyectos";
import { AGENDAR_REUNION, type PaginaWhatsapp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

// Secciones de las páginas por servicio (D-210, D-211): /tienda-virtual y /sistemas-a-medida.
// Dos botones en cada llamado: «Cotizar por WhatsApp» (principal, lima) y «Agendar reunión» (secundario).
// Componentes de servidor; solo el botón de WhatsApp hidrata (para medir el clic).

const porSlug = (slug: string) => proyectos.find((p) => p.slug === slug) as Proyecto;

/** Los dos caminos del sitio, siempre en el mismo orden. */
export function DosBotones({ pagina, tipo, lugar, className }: { pagina: PaginaWhatsapp; tipo: string; lugar: string; className?: string }) {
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
  children,
}: {
  etiqueta: string;
  titulo: string;
  /** Segunda frase del título, en cursiva lima. */
  tituloSigue?: string;
  texto: string;
  /** Precio, forma de pago y plazo: lo que la persona quiere saber antes de escribir. */
  datos: string[];
  pagina: PaginaWhatsapp;
  tipo: string;
  /** La imagen de la derecha. */
  children: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32">
      <Glow className="left-1/2 top-[-18rem] h-[44rem] w-[64rem] -translate-x-1/2" />
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <div className="animate-fade-up">
            <Badge>{etiqueta}</Badge>
          </div>
          {/* El h1 no se anima: es el LCP */}
          <h1 className="mx-auto mt-6 max-w-2xl font-display text-[clamp(2rem,6.4vw,3.5rem)] font-extrabold leading-[1.04] tracking-display text-white lg:mx-0">
            {titulo}
            {tituloSigue && (
              <>
                {" "}
                <em className="font-acento font-normal italic tracking-normal text-lime">{tituloSigue}</em>
              </>
            )}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-v2-lead text-fog lg:mx-0">{texto}</p>
          <DosBotones pagina={pagina} tipo={tipo} lugar="inicio" className="mt-8 sm:justify-center lg:justify-start" />
          <ul className="mx-auto mt-6 flex w-fit flex-col items-start gap-x-4 gap-y-2 text-sm text-fog sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center lg:mx-0 lg:justify-start">
            {datos.map((d, i) => (
              <li key={d} className={cn("flex items-center gap-2", i === 0 && "font-semibold text-white")}>
                <Check aria-hidden className="h-4 w-4 text-lime" />
                {d}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">{children}</div>
      </Container>
    </section>
  );
}

type Pedido = {
  etiqueta: string;
  titulo: string;
  lineas: { cantidad: string; producto: string }[];
  entrega: string;
  pie: string;
};

/** Una tienda real y, encima, cómo llega el pedido al WhatsApp (ilustración marcada como ejemplo). */
export function TiendaYPedido({ slug, pedido }: { slug: string; pedido: Pedido }) {
  return (
    <div className="relative pb-36 sm:pb-20">
      <div className="v2-card p-1.5 shadow-2xl">
        <div className="v2-frame aspect-[16/10]">
          <ProjectPreview proyecto={porSlug(slug)} priority sizes="(min-width: 1024px) 540px, 92vw" />
        </div>
      </div>
      <figure className="absolute bottom-0 right-3 w-[16.5rem] rounded-frame border border-white/15 bg-surface-2 p-4 text-left shadow-2xl sm:right-6 sm:w-[19rem]">
        <div className="flex items-center gap-2.5">
          <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lime text-ink">
            <MessageCircle className="h-5 w-5" />
          </span>
          <p className="flex-1 font-display text-base font-bold tracking-heading text-white">{pedido.titulo}</p>
          <span className="text-xs text-fog-dim">{pedido.etiqueta}</span>
        </div>
        <ul className="mt-3 space-y-1.5 border-t border-white/8 pt-3 text-sm">
          {pedido.lineas.map((l) => (
            <li key={l.producto} className="flex gap-3">
              <span className="w-6 shrink-0 font-semibold tabular-nums text-lime">{l.cantidad} ×</span>
              <span className="text-white">{l.producto}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-fog">{pedido.entrega}</p>
        <figcaption className="mt-3 border-t border-white/8 pt-3 text-xs text-fog-dim">{pedido.pie}</figcaption>
      </figure>
    </div>
  );
}

/** Dos trabajos reales, uno sobre otro. */
export function DosTrabajos({ slugs }: { slugs: string[] }) {
  const [a, b] = slugs.map(porSlug);
  return (
    <div className="relative pb-[18%] pr-[14%]">
      <div className="v2-card p-1.5 shadow-2xl">
        <div className="v2-frame aspect-[16/10]">
          <ProjectPreview proyecto={a} priority sizes="(min-width: 1024px) 480px, 86vw" />
        </div>
      </div>
      <div className="absolute bottom-0 right-0 w-[52%] rotate-[3deg]">
        <div className="v2-card p-1.5 shadow-2xl">
          <div className="v2-frame aspect-[16/10]">
            <ProjectPreview proyecto={b} sizes="(min-width: 1024px) 260px, 46vw" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── App gratis o tienda propia ───────────────────────────────────────── */

export function Comparacion({
  titulo,
  empiezas,
  creces,
  columnas,
  filas,
  nota,
}: {
  titulo: string;
  empiezas: { titulo: string; texto: string };
  creces: { titulo: string; texto: string };
  columnas: string[];
  filas: { que: string; valores: string[] }[];
  nota: string;
}) {
  const nuestra = columnas.length - 1;
  return (
    <section aria-labelledby="comparacion" className="py-20 sm:py-28">
      <Container>
        <SectionHeader id="comparacion" title={titulo} />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 sm:gap-10">
          {[empiezas, creces].map((x) => (
            <div key={x.titulo}>
              <h3 className="font-display text-lg font-bold tracking-heading text-white">{x.titulo}</h3>
              <p className="mt-1.5 max-w-md leading-relaxed text-fog">{x.texto}</p>
            </div>
          ))}
        </div>

        {/* Una sola tabla: en celular cada fila se abre en bloque, con el nombre de la opción al lado del dato */}
        <Reveal className="mt-10">
          <div className="v2-card overflow-hidden">
            <table className="block w-full text-left sm:table sm:table-fixed">
              <caption className="sr-only">{titulo}</caption>
              <thead className="sr-only sm:not-sr-only sm:table-header-group">
                <tr>
                  <th scope="col" className="w-[19%] p-5">
                    <span className="sr-only">Qué comparar</span>
                  </th>
                  {columnas.map((c, i) => (
                    <th
                      key={c}
                      scope="col"
                      className={cn("p-5 font-display text-base font-bold tracking-heading", i === nuestra ? "bg-lime/[0.07] text-lime" : "text-white")}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="block sm:table-row-group">
                {filas.map((f) => (
                  <tr key={f.que} className="block border-t border-white/8 px-2.5 py-4 first:border-t-0 sm:table-row sm:p-0 sm:first:border-t">
                    <th scope="row" className="block px-2.5 pb-2 text-sm font-semibold text-white sm:table-cell sm:border-t sm:border-white/8 sm:p-5 sm:align-top sm:font-medium sm:text-fog">
                      {f.que}
                    </th>
                    {f.valores.map((v, i) => (
                      <td
                        key={i}
                        className={cn(
                          "grid grid-cols-[9.4rem_1fr] gap-2 rounded-[10px] px-2.5 py-2 text-sm leading-relaxed sm:table-cell sm:rounded-none sm:border-t sm:border-white/8 sm:p-5 sm:align-top",
                          i === nuestra ? "bg-lime/[0.07] font-semibold text-white" : "text-fog"
                        )}
                      >
                        <span aria-hidden className={cn("whitespace-nowrap text-[13px] font-normal sm:hidden", i === nuestra ? "text-lime" : "text-fog-dim")}>
                          {columnas[i]}
                        </span>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-fog-dim">{nota}</p>
        </Reveal>
      </Container>
    </section>
  );
}

/* ── Caso destacado ───────────────────────────────────────────────────── */

export function CasoAncho({ slug, texto, boton }: { slug: string; texto: string; boton: string }) {
  const p = porSlug(slug);
  const datos = [
    p.ficha.duracion && { valor: p.ficha.duracion, texto: "de principio a fin" },
    p.puntajes?.mostrar === "todo" && { valor: String(p.puntajes.celular.rendimiento), texto: "en velocidad (celular)" },
  ].filter(Boolean) as { valor: string; texto: string }[];
  return (
    <Reveal>
      <article className="v2-card grid gap-6 p-2 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-10">
        <div className="v2-frame aspect-[16/10]">
          <ProjectPreview proyecto={p} captura={1} sizes="(min-width: 1024px) 600px, 92vw" />
        </div>
        <div className="px-4 pb-5 lg:py-6 lg:pl-0 lg:pr-8">
          <p className="text-sm text-fog-dim">{[p.ficha.sector, p.ficha.ciudad].filter(Boolean).join(" · ")}</p>
          <h3 className="mt-1.5 font-display text-v2-h3 font-bold tracking-heading text-white">{p.nombre}</h3>
          <p className="mt-3 text-fog">{texto}</p>
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
            {datos.map((d) => (
              <div key={d.texto} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-fog-dim">{d.texto}</dt>
                <dd className="font-display text-3xl font-extrabold leading-none tracking-display text-lime">{d.valor}</dd>
              </div>
            ))}
          </dl>
          <Link
            href={`/portafolio/${p.slug}`}
            className="group mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-lime"
          >
            {boton}
            <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </article>
    </Reveal>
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
    <section id="precio" aria-labelledby="precio-titulo" className="relative isolate scroll-mt-20 py-20 sm:py-28">
      <GridBackground orb="50% 30%" />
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

/* ── Qué se puede ordenar (sistemas) ──────────────────────────────────── */

export function OpcionesSistema({ titulo, items }: { titulo: string; items: { titulo: string; texto: string }[] }) {
  return (
    <section aria-labelledby="opciones" className="py-20 sm:py-28">
      <Container>
        <SectionHeader id="opciones" title={titulo} />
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
