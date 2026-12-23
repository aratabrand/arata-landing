"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// Lista de puntos con foto (D-219, referencia Morse), sobre sección clara: el punto elegido es una tarjeta
// negra con el título en lima, igual que nuestra columna en la tabla de comparación, y a su lado cambia la foto. Las fotos llegan ya hechas desde el servidor; solo se montan al elegirlas.
export default function Vitrina({ items, fotos }: { items: { titulo: string; texto: string }[]; fotos: ReactNode[] }) {
  const [actual, setActual] = useState(0);
  const [vistas, setVistas] = useState<ReadonlySet<number>>(() => new Set([0]));
  const elegir = (i: number) => {
    setVistas((v) => (v.has(i) ? v : new Set(v).add(i)));
    setActual(i);
  };
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
      <ul className="order-2 flex flex-col gap-2.5 lg:order-1">
        {items.map((it, i) => {
          const on = i === actual;
          return (
            <li key={it.titulo}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => elegir(i)}
                className={cn(
                  "w-full rounded-[26px] px-6 py-5 text-left transition-colors duration-300 sm:px-7",
                  on ? "bg-ink text-lime" : "text-ink hover:bg-ink/8"
                )}
              >
                <span className="block font-display text-xl font-bold tracking-heading sm:text-2xl">{it.titulo}</span>
                {/* El texto siempre está escrito: elegir solo cambia la foto y el color */}
                <span className={cn("mt-1 block leading-relaxed", on ? "text-white/85" : "text-grafito")}>{it.texto}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="relative order-1 aspect-[4/5] sm:aspect-square lg:order-2">
        {fotos.map((f, i) => (
          <div key={i} aria-hidden={i !== actual} className={cn("absolute inset-0 transition-opacity duration-500 [&>*]:h-full", i === actual ? "opacity-100" : "pointer-events-none opacity-0")}>
            {vistas.has(i) && f}
          </div>
        ))}
      </div>
    </div>
  );
}
