import Image from "next/image";
import Reveal from "@/components/Reveal";
import BotonWhatsapp from "./BotonWhatsapp";
import { Button } from "./Button";
import { Check, MessageCircle } from "./iconos";
import { Assurances } from "./Pricing";
import { Container, Entrada, SectionHeader } from "./primitives";
import ProjectPreview from "./ProjectPreview";
import { agendarCon } from "./ServiceSections";
import { proyectos, type Proyecto } from "@/content/proyectos";
import { AGENDAR_REUNION, type PaginaWhatsapp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

// Secciones de las páginas por servicio (D-210, D-211): tienda, páginas web, empresas y sistemas.
// Dos botones en cada llamado: «Cotizar por WhatsApp» (principal, lima) y «Agendar reunión» (secundario).
// Componentes de servidor; solo el botón de WhatsApp hidrata (para medir el clic).

const porSlug = (slug: string) => proyectos.find((p) => p.slug === slug) as Proyecto;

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
        <li key={d} className={cn("flex items-center gap-2", i === 0 && "font-medium text-white")}>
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
  children,
}: {
  etiqueta: string;
  titulo: string;
  /** Segunda frase del título. */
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
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div className="text-center lg:text-left">
          {/* El h1 no se anima: es el LCP */}
          <h1 className="mx-auto max-w-2xl text-v2-hero text-white lg:mx-0">
            {titulo}
            {tituloSigue && ` ${tituloSigue}`}
          </h1>
          <Entrada etiqueta={etiqueta} texto={texto} className="mx-auto mt-6 lg:mx-0" />
          <DosBotones pagina={pagina} tipo={tipo} lugar="inicio" className="mt-8 sm:justify-center lg:justify-start" />
          <DatosClave items={datos} className="lg:mx-0 lg:justify-start" />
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
      <div className="v2-frame aspect-[16/10]">
        <ProjectPreview proyecto={porSlug(slug)} priority sizes="(min-width: 1024px) 540px, 92vw" />
      </div>
      <figure className="absolute bottom-0 right-3 w-[16.5rem] v2-vidrio rounded-frame p-4 text-left shadow-2xl sm:right-6 sm:w-[19rem]">
        <div className="flex items-center gap-2.5">
          <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lime text-ink">
            <MessageCircle className="h-5 w-5" />
          </span>
          <p className="flex-1 font-display text-base font-medium tracking-heading text-white">{pedido.titulo}</p>
          <span className="text-xs text-fog-dim">{pedido.etiqueta}</span>
        </div>
        <ul className="mt-3 space-y-1.5 border-t border-white/8 pt-3 text-sm">
          {pedido.lineas.map((l) => (
            <li key={l.producto} className="flex gap-3">
              <span className="w-6 shrink-0 font-medium tabular-nums text-lime">{l.cantidad} ×</span>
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

/** Dos trabajos reales, uno sobre otro. Con un solo trabajo, van dos pantallas de ese mismo sitio (D-218). */
export function DosTrabajos({ slugs }: { slugs: string[] }) {
  const [a, b] = slugs.map(porSlug);
  return (
    <div className="relative pb-[18%] pr-[14%]">
      <div className="v2-frame aspect-[16/10]">
        <ProjectPreview proyecto={a} priority sizes="(min-width: 1024px) 480px, 86vw" />
      </div>
      <div className="v2-frame absolute bottom-0 right-0 aspect-[16/10] w-[52%] outline outline-8 outline-noche">
        <ProjectPreview proyecto={b ?? a} captura={b ? 0 : 1} sizes="(min-width: 1024px) 260px, 46vw" />
      </div>
    </div>
  );
}

/* ── Comparación (la última columna es la nuestra) ────────────────────── */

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

        {/* Una sola tabla: en celular cada fila se abre en bloque, con el nombre de la opción al lado del dato */}
        <Reveal className="mt-10">
          <div className="v2-tabla">
            <p className="v2-tabla-franja" aria-hidden>
              <span>Comparación</span>
              <span>{filas.length} diferencias</span>
            </p>
            <div className="v2-tabla-cuerpo">
              <table className="block w-full text-left sm:table sm:table-fixed">
                <caption className="sr-only">{titulo}</caption>
                <thead className="sr-only sm:not-sr-only sm:table-header-group">
                  <tr className="text-sm text-fog">
                    <th scope="col" className="w-[24%] px-5 py-4 font-medium">
                      Qué cambia
                    </th>
                    {columnas.map((c, i) => (
                      <th key={c} scope="col" className={cn("px-5 py-4 font-medium", i === nuestra && "text-lime")}>
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="block sm:table-row-group">
                  {filas.map((f) => (
                    <tr key={f.que} className="block border-t border-white/8 px-4 py-5 first:border-t-0 sm:table-row sm:p-0 sm:first:border-t">
                      <th scope="row" className="block pb-2.5 font-medium text-white sm:table-cell sm:px-5 sm:py-5 sm:align-top">
                        {f.que}
                      </th>
                      {f.valores.map((v, i) => (
                        <td key={i} className="grid grid-cols-[9.4rem_1fr] items-baseline gap-2 py-1.5 text-fog sm:table-cell sm:px-5 sm:py-5 sm:align-top">
                          <span aria-hidden className={cn("whitespace-nowrap text-sm sm:hidden", i === nuestra ? "text-lime" : "text-fog-dim")}>
                            {columnas[i]}
                          </span>
                          {i === nuestra ? <span className="v2-ficha w-fit">{v}</span> : <span>{v}</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {nota && <p className="mt-4 text-sm text-fog-dim">{nota}</p>}
        </Reveal>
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
              <h2 id="precio-titulo" className="font-display font-medium tracking-display text-white">
                <span className="block text-v2-h3">{antes}</span>
                <span className="mt-2 block text-v2-hero">{precio}</span>
              </h2>
              <p className="mt-2 text-sm font-medium text-white">{iva}</p>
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

/* ── Por qué nosotros (Inicio): foto a la izquierda y los puntos con líneas finas ─────────────────────────── */

export function PuntosConFoto({ id, titulo, texto, foto, items }: { id: string; titulo: string; texto?: string; foto: { src: string; foco?: string }; items: { titulo: string; texto: string }[] }) {
  return (
    <section aria-labelledby={id} className="py-20 sm:py-28">
      <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-foto max-lg:aspect-[4/3]">
          {/* Escena de ambiente, sin personas identificables: no es una foto del equipo */}
          <Image src={foto.src} alt="" fill sizes="(min-width: 1024px) 500px, 92vw" className="object-cover" style={{ objectPosition: foto.foco }} />
        </Reveal>
        <div>
          <h2 id={id} className="text-v2-h2 text-white">{titulo}</h2>
          {texto && <p className="mt-4 max-w-lg text-v2-lead text-fog">{texto}</p>}
          <ul className="mt-8 border-t border-white/12">
            {items.map((it) => (
              <li key={it.titulo} className="border-b border-white/12 py-5">
                <h3 className="text-v2-h3 text-white">{it.titulo}</h3>
                <p className="mt-1.5 max-w-lg text-fog">{it.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
