"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Ilustración del panel (D-223): una página de ejemplo que la persona edita de verdad. Escribe otro título o toca otra
// foto y la página cambia al momento. No guarda ni manda nada. Las piezas van entrando con el scroll (.v2-pieza).

const FOTOS = [
  { src: "/tarjetas/cafe.webp", nombre: "la cafetería", foco: "50% 60%" },
  { src: "/tarjetas/barberia.webp", nombre: "la barbería", foco: "50% 40%" },
  { src: "/tarjetas/restaurante.webp", nombre: "un plato", foco: "50% 60%" },
];
const VISITAS = [34, 48, 42, 60, 55, 78, 100];

export default function EditorEjemplo({ titulo }: { titulo: string }) {
  const [texto, setTexto] = useState(titulo);
  const [foto, setFoto] = useState(0);

  return (
    <div className="relative pb-14 sm:pb-16 sm:pl-24">
      {/* La página */}
      <div className="v2-pieza relative isolate flex aspect-[4/5] items-end sm:aspect-[4/3] overflow-hidden rounded-foto border border-white/12 bg-surface-1 p-3 sm:p-6" style={{ "--turno": 0 } as React.CSSProperties}>
        {FOTOS.map((f, i) => (
          <Image
            key={f.src}
            src={f.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 520px, 92vw"
            className={cn("-z-10 object-cover transition-opacity duration-500", i === foto ? "opacity-100" : "opacity-0")}
            style={{ objectPosition: f.foco }}
          />
        ))}
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <span className="absolute right-3 top-3 v2-vidrio rounded-[10px] px-3 py-1.5 text-sm text-white sm:right-6 sm:top-6">Ejemplo</span>
        <p aria-hidden className="mb-36 line-clamp-2 min-h-[1.3em] max-w-full break-words rounded-[6px] px-2 py-1 text-v2-h3 text-white outline outline-2 outline-lime sm:mb-28 sm:ml-28 lg:ml-24">
          {texto || "\u00A0"}
        </p>
      </div>

      {/* El panel */}
      <div className="v2-pieza v2-vidrio absolute inset-x-3 bottom-0 rounded-[16px] p-4 text-sm sm:left-0 sm:right-auto sm:w-[17rem]" style={{ "--turno": 1 } as React.CSSProperties}>
        <label className="block text-white/80">
          Título
          <input
            id="ejemplo-titulo"
            type="text"
            value={texto}
            maxLength={42}
            autoComplete="off"
            data-clarity-mask="true"
            onChange={(e) => setTexto(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-[12px] border border-white/20 bg-black/40 px-3 text-base text-white outline-none transition-colors focus:border-lime"
          />
        </label>
        <p className="mt-3 text-white/80">Foto</p>
        <div className="mt-1.5 grid grid-cols-3 gap-2">
          {FOTOS.map((f, i) => (
            <button
              key={f.src}
              type="button"
              aria-label={`Poner la foto de ${f.nombre}`}
              aria-pressed={i === foto}
              onClick={() => setFoto(i)}
              className={cn("relative h-12 overflow-hidden rounded-[10px] outline outline-2 -outline-offset-2 transition-[outline-color]", i === foto ? "outline-lime" : "outline-transparent hover:outline-white/50")}
            >
              <Image src={f.src} alt="" fill sizes="80px" className="-z-10 object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Las métricas */}
      <div aria-hidden className="v2-pieza absolute left-3 top-3 flex items-baseline gap-2 rounded-[14px] bg-white px-3.5 py-2 text-sm text-ink sm:bottom-0 sm:left-auto sm:right-6 sm:top-auto sm:block sm:w-[11rem] sm:rounded-[16px] sm:p-4" style={{ "--turno": 2 } as React.CSSProperties}>
        <p>Visitas</p>
        <p className="text-v2-h3">128</p>
        <div className="mt-2 hidden h-10 items-end sm:flex gap-1">
          {VISITAS.map((v, i) => (
            <span key={i} className={cn("flex-1 rounded-[3px]", i === VISITAS.length - 1 ? "bg-lime" : "bg-ink/15")} style={{ height: `${v}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
