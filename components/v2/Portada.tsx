import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "./primitives";
import { cn } from "@/lib/utils";

// Portadas (D-220, referencia akilastudio.com): título grande y liviano en dos tonos, un párrafo corto,
// los dos botones y, enseguida, el trabajo real. Nada de fotos de ambiente ni texto encima de imágenes.
// Cada página cambia lo que muestra y cómo se acomoda: `lado` (al lado del texto) o `abajo` (a todo el ancho).

/** Título de portada: la segunda frase va en gris. Es el único título del sitio con dos tonos. */
export function TituloPortada({ titulo, sigue, className }: { titulo: string; sigue?: string; className?: string }) {
  return (
    // El h1 no se anima: es lo primero que se pinta (LCP)
    <h1 className={cn("text-v2-hero text-white", className)}>
      {titulo}
      {sigue && <span className="block text-white/45">{sigue}</span>}
    </h1>
  );
}

/** Precio, forma de pago y plazo: una lista con líneas, sin íconos. */
export function Datos({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("border-t border-white/12", className)}>
      {items.map((d) => (
        <li key={d} className="border-b border-white/12 py-3 text-fog first:text-white">
          {d}
        </li>
      ))}
    </ul>
  );
}

export function Portada({
  titulo,
  sigue,
  apertura,
  texto,
  datos,
  botones,
  vista,
  forma,
}: {
  titulo: string;
  sigue?: string;
  /** Primera frase del párrafo, en blanco (qué es y dónde: lo que la gente busca en Google). */
  apertura?: string;
  texto: ReactNode;
  datos: string[];
  botones: ReactNode;
  vista: ReactNode;
  forma: "lado" | "abajo";
}) {
  const parrafo = (
    <p className="max-w-[34rem] text-v2-lead text-fog">
      {apertura && <span className="text-white">{apertura}. </span>}
      {texto}
    </p>
  );
  if (forma === "lado")
    return (
      <section className="overflow-hidden pb-20 pt-28 sm:pb-28 lg:pt-36">
        <Container className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14">
          <div>
            <TituloPortada titulo={titulo} sigue={sigue} className="lg:text-[clamp(2.25rem,3.35vw,3.1rem)]" />
            <div className="mt-6 sm:mt-7">{parrafo}</div>
            <div className="mt-8">{botones}</div>
            <Datos items={datos} className="mt-10 max-w-[34rem]" />
          </div>
          {vista}
        </Container>
      </section>
    );
  return (
    <section className="overflow-hidden pb-20 pt-28 sm:pb-28 lg:pt-36">
      <Container>
        <TituloPortada titulo={titulo} sigue={sigue} className="max-w-[60rem]" />
        <div className="mt-7 grid gap-10 lg:mt-9 lg:grid-cols-[1fr_20rem] lg:items-end lg:gap-16">
          <div>
            {parrafo}
            <div className="mt-8">{botones}</div>
          </div>
          <Datos items={datos} />
        </div>
        <div className="mt-14 lg:mt-16">{vista}</div>
      </Container>
    </section>
  );
}

/* ── Lo que muestra cada portada: siempre pantallas reales ────────────── */

const PANTALLA = "overflow-hidden rounded-foto border border-white/10 bg-surface-2";

/** Tienda: el recorrido de compra en la tienda de Caravana, de derecha a izquierda se sale de la pantalla. */
export function VistaTienda({ pasos }: { pasos: { src: string; alt: string; pie: string }[] }) {
  return (
    <ol className="-mx-4 flex gap-3 overflow-x-auto px-4 [scrollbar-width:none] sm:gap-4 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:[width:calc(100%+max(0px,(100vw-1200px)/3))]">
      {pasos.map((p, i) => (
        <li key={p.src} className="w-[62vw] shrink-0 sm:w-[36vw] lg:w-auto">
          <figure>
            <div className={cn(PANTALLA, "relative aspect-[390/820]")}>
              <Image src={p.src} alt={p.alt} fill priority={i === 0} sizes="(min-width: 1024px) 290px, 62vw" className="object-cover object-top" />
            </div>
            <figcaption className="mt-3 text-sm text-fog">{p.pie}</figcaption>
          </figure>
        </li>
      ))}
    </ol>
  );
}

/** Página web: el mismo sitio en computador y en celular, a la misma altura y sin marcos dibujados. */
export function VistaDoble({ pc, celular, alt, priority = false, className }: { pc: string; celular?: string; alt: string; priority?: boolean; className?: string }) {
  if (!celular)
    return (
      <div className={cn(PANTALLA, "relative aspect-[16/10]", className)}>
        <Image src={pc} alt={alt} fill sizes="(min-width: 1200px) 1136px, 92vw" priority={priority} className="object-cover object-top" />
      </div>
    );
  return (
    <div className={cn("grid gap-3 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,0.4621fr)] sm:gap-4", className)}>
      <div className={cn(PANTALLA, "relative order-2 aspect-[16/10] sm:order-1")}>
        <Image src={pc} alt={alt} fill sizes="(min-width: 1200px) 870px, 92vw" priority={priority} className="object-cover object-top" />
      </div>
      <div className={cn(PANTALLA, "relative order-1 aspect-[4/5] sm:order-2 sm:aspect-auto")}>
        <Image src={celular} alt={`${alt}, en el celular`} fill sizes="(min-width: 640px) 260px, 92vw" className="object-cover object-top" />
      </div>
    </div>
  );
}

/** Empresas: varias páginas del mismo sitio. */
export function VistaPaginas({ paginas }: { paginas: { src: string; alt: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:grid-rows-2">
      {paginas.map((p, i) => (
        <div key={p.src} className={cn(PANTALLA, "relative aspect-[16/10]", i === 0 && "col-span-2 lg:col-span-1 lg:row-span-2 lg:aspect-auto")}>
          <Image src={p.src} alt={p.alt} fill priority={i === 0} sizes={i === 0 ? "(min-width: 1024px) 750px, 92vw" : "(min-width: 1024px) 370px, 46vw"} className="object-cover object-left-top" />
        </div>
      ))}
    </div>
  );
}

/** Sistemas: el panel, más grande que su columna, sale por el borde derecho. */
export function VistaSistema({ src, alt, pie }: { src: string; alt: string; pie: string }) {
  return (
    <figure className="lg:-mr-[40vw]">
      <div className={cn(PANTALLA, "relative aspect-[4/3] lg:aspect-[16/10] lg:w-[min(64rem,72vw)]")}>
        <Image src={src} alt={alt} fill priority sizes="(min-width: 1024px) 1024px, 92vw" className="object-cover object-left-top" />
      </div>
      <figcaption className="mt-3 text-sm text-fog">{pie}</figcaption>
    </figure>
  );
}

