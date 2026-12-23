import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Fotografía grande con una pieza de interfaz real encima (D-219, referencia Morse).
// Reemplaza las ilustraciones SVG: una foto real (locales y productos de clientes, o el render de sus
// sitios) y, encima, UNA tarjeta blanca que muestra lo que la persona recibe. Las piezas son texto HTML
// y van aria-hidden: lo que dicen ya está en el texto de la sección.

export type FotoDef = { src: string; alt: string; /** object-position */ foco?: string; pieza?: Pieza };

export function Foto({
  foto,
  sizes = "(min-width: 1024px) 560px, 92vw",
  className,
  priority = false,
  children,
}: {
  foto: FotoDef;
  sizes?: string;
  className?: string;
  priority?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={cn("relative isolate overflow-hidden rounded-foto bg-surface-2", className)}>
      <Image src={foto.src} alt={foto.alt} fill sizes={sizes} priority={priority} className="object-cover" style={foto.foco ? { objectPosition: foto.foco } : undefined} />
      {foto.pieza && <PiezaFlotante pieza={foto.pieza} />}
      {children}
    </div>
  );
}

/* ── Piezas de interfaz ───────────────────────────────────────────────── */

export type Pieza =
  | { tipo: "chat"; mensajes: { texto: string; mio?: boolean }[] }
  | { tipo: "pedido"; titulo: string; lineas: { cantidad: string; producto: string }[]; entrega: string }
  | { tipo: "producto"; nombre: string; precio: string; estado: string }
  | { tipo: "direccion"; url: string }
  | { tipo: "etapas"; titulo: string; etapas: string[]; actual: number };

const TARJETA = "rounded-[22px] bg-white text-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]";

export function PiezaFlotante({ pieza: p }: { pieza: Pieza }) {
  if (p.tipo === "chat")
    return (
      <ul aria-hidden className="absolute inset-x-5 bottom-5 flex flex-col gap-2 sm:inset-x-8 sm:bottom-8">
        {p.mensajes.map((m, i) => (
          <li
            key={m.texto}
            className={cn(
              "v2-llega w-fit max-w-[85%] rounded-[20px] px-4 py-2.5 text-[0.95rem] font-medium shadow-[0_12px_30px_-12px_rgba(0,0,0,0.5)] sm:text-base",
              m.mio ? "self-end rounded-br-md bg-lime text-ink" : "rounded-bl-md bg-white text-ink"
            )}
            style={{ ["--i" as string]: i }}
          >
            {m.texto}
          </li>
        ))}
      </ul>
    );
  if (p.tipo === "direccion")
    return (
      <p aria-hidden className={cn(TARJETA, "v2-llega absolute bottom-6 left-1/2 w-max max-w-[86%] -translate-x-1/2 !rounded-full px-7 py-3.5 text-center font-display text-lg font-bold tracking-heading sm:bottom-9 sm:text-2xl")}>
        {p.url}
      </p>
    );
  return (
    <div aria-hidden className={cn(TARJETA, "v2-llega absolute inset-x-5 bottom-5 mx-auto max-w-sm p-5 sm:inset-x-8 sm:bottom-8")}>
      {p.tipo === "pedido" && (
        <>
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-display text-lg font-bold tracking-heading">{p.titulo}</p>
            <p className="text-xs text-grafito">Ejemplo</p>
          </div>
          <ul className="mt-3 divide-y divide-ink/10 border-t border-ink/10 text-sm">
            {p.lineas.map((l) => (
              <li key={l.producto} className="flex justify-between gap-4 py-2">
                <span className="font-medium">{l.producto}</span>
                <span className="tabular-nums text-grafito">{l.cantidad}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 rounded-full bg-ink px-4 py-2 text-center text-sm font-semibold text-white">{p.entrega}</p>
        </>
      )}
      {p.tipo === "producto" && (
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium leading-snug text-grafito">{p.nombre}</p>
            <p className="mt-1 font-display text-2xl font-bold tracking-heading">{p.precio}</p>
          </div>
          <p className="shrink-0 rounded-full bg-lime px-4 py-2 text-sm font-semibold">{p.estado}</p>
        </div>
      )}
      {p.tipo === "etapas" && (
        <>
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-display text-lg font-bold tracking-heading">{p.titulo}</p>
            <p className="text-xs text-grafito">Ejemplo</p>
          </div>
          <ol className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[0.8rem] font-semibold">
            {p.etapas.map((e, i) => (
              <li key={e} className={cn("rounded-full px-2 py-2", i < p.actual && "bg-ink/8 text-ink", i === p.actual && "bg-lime", i > p.actual && "text-grafito ring-1 ring-inset ring-ink/12")}>
                {e}
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  );
}

/** Celular con la captura real del sitio adentro. */
export function Celular({ src, className, sizes = "240px" }: { src: string; className?: string; sizes?: string }) {
  return (
    <div aria-hidden className={cn("relative aspect-[390/844] overflow-hidden rounded-[12%/5.6%] border-[3px] border-[#1b1b1f] bg-black shadow-[0_30px_70px_-20px_rgba(0,0,0,0.75)] sm:border-[5px]", className)}>
      <Image src={src} alt="" fill sizes={sizes} className="object-cover object-top" />
    </div>
  );
}
