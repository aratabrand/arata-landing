"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { onInView } from "@/lib/inview";
import { cn } from "@/lib/utils";
import Reveal from "@/components/Reveal";
import type { Escena } from "@/content/escenas";

export type Punto = { icono: string; titulo?: string; texto: string };

/**
 * Lista de puntos con foto (D-222): al tocar uno se le pinta la línea de abajo en lima y la foto cambia, con un aviso
 * de vidrio arriba y un dato en blanco abajo (referencia que mandó Sergio). El primero arranca elegido.
 * Todo el texto de la lista va en el HTML del servidor; lo de la foto solo ilustra (aria-hidden) y se marca como ejemplo.
 */
export default function PuntosInteractivos({
  id,
  items,
  escenas,
  nota,
  encabezado,
  fotoDerecha = false,
}: {
  id: string;
  items: Punto[];
  escenas: Record<string, Escena>;
  nota: string;
  encabezado: React.ReactNode;
  fotoDerecha?: boolean;
}) {
  const [activo, setActivo] = useState(0);
  // Las demás fotos se piden al llegar a la sección, para que el cambio sea inmediato sin pesar en la carga.
  const [todas, setTodas] = useState(false);
  const foto = useRef<HTMLDivElement | null>(null);
  useEffect(() => (foto.current ? onInView(foto.current, () => setTodas(true), 0.01) : undefined), []);

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-x-20 lg:gap-y-10">
      <div className={cn("lg:self-end", !fotoDerecha && "lg:col-start-2")}>{encabezado}</div>

      <div className={cn("lg:row-span-2 lg:row-start-1 lg:self-center", fotoDerecha ? "lg:col-start-2" : "lg:col-start-1")}>
        <div ref={foto} id={`${id}-foto`} aria-hidden className="relative isolate aspect-[5/4] overflow-hidden rounded-foto bg-surface-1 sm:aspect-[4/3] lg:aspect-[4/5] lg:max-h-[40rem] lg:w-full">
          {items.map((it, i) => {
            const e = escenas[it.icono];
            const on = i === activo;
            if (!e || (!todas && !on)) return null;
            return (
              <div key={it.icono} className={cn("absolute inset-0 transition-opacity duration-500", on ? "opacity-100" : "opacity-0")}>
                <Image
                  src={e.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 540px, 92vw"
                  className={cn("object-cover transition-transform duration-[900ms] ease-out motion-reduce:transition-none", on ? "scale-100" : "scale-[1.06]")}
                  style={{ objectPosition: e.foco }}
                />
                <div className="absolute inset-x-3 top-3 v2-vidrio rounded-[16px] px-4 py-3 text-sm sm:inset-x-6 sm:top-6">
                  <p className="font-medium text-white">{e.aviso[0]}</p>
                  <p className="text-white/80">{e.aviso[1]}</p>
                </div>
                <p className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-4 rounded-[16px] bg-white px-4 py-3 text-sm font-medium text-ink sm:inset-x-6 sm:bottom-6 sm:py-4 sm:text-base">
                  <span>{e.dato[0]}</span>
                  <span className="shrink-0">{e.dato[1]}</span>
                </p>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-fog-dim">{nota}</p>
      </div>

      <ul className={cn("border-t border-white/12 lg:self-start", !fotoDerecha && "lg:col-start-2")}>
        {items.map((it, i) => {
          const on = i === activo;
          const boton = (
            // El botón cubre toda la fila: se toca en cualquier parte
            <button type="button" aria-pressed={on} aria-controls={`${id}-foto`} onClick={() => setActivo(i)} className="text-left after:absolute after:inset-0 after:content-['']">
              {it.titulo ?? it.texto}
            </button>
          );
          const tono = on ? "text-white" : "text-white/75 group-hover:text-white";
          return (
            <Reveal as="li" key={it.icono} delay={i * 90} className="group relative border-b border-white/12 py-5">
              {it.titulo ? (
                <>
                  <h3 className={cn("text-v2-h3 transition-colors", tono)}>{boton}</h3>
                  <p className="mt-1.5 max-w-lg text-fog">{it.texto}</p>
                </>
              ) : (
                <p className={cn("text-v2-lead transition-colors", tono)}>{boton}</p>
              )}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-0 -bottom-px h-0.5 origin-left bg-lime transition-transform duration-500 ease-out motion-reduce:transition-none",
                  on ? "scale-x-100" : "scale-x-0"
                )}
              />
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
