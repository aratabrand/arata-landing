"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight } from "./iconos";

/** Un dato de la portada: la frase corta y qué significa. */
export type Dato = { titulo: string; texto: string };

const SEGUNDOS = 5;

/**
 * Precio, forma de pago y plazo debajo de los botones de la portada (D-223, referencia de Sergio): una tarjeta de vidrio
 * que los va pasando, con la línea de avance arriba, dos flechas y «01/04».
 * Pasa sola; se detiene con el mouse o el foco encima, y para siempre cuando la persona usa las flechas o si tiene
 * «reducir movimiento». Todos los datos van en el HTML, uno sobre otro, así la tarjeta no cambia de alto.
 */
export default function DatosPortada({ items, className }: { items: Dato[]; className?: string }) {
  const [actual, setActual] = useState(0);
  const [sola, setSola] = useState(false);
  const [encima, setEncima] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const total = items.length;

  useEffect(() => {
    const el = caja.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let usada = false;
    const io = new IntersectionObserver(([v]) => setSola(v.isIntersecting && !usada));
    const usar = () => {
      usada = true;
      setSola(false);
    };
    io.observe(el);
    el.addEventListener("click", usar);
    return () => {
      io.disconnect();
      el.removeEventListener("click", usar);
    };
  }, []);

  useEffect(() => {
    if (!sola || encima) return;
    const t = window.setTimeout(() => setActual((a) => (a + 1) % total), SEGUNDOS * 1000);
    return () => window.clearTimeout(t);
  }, [sola, encima, actual, total]);

  const ir = (d: number) => setActual((a) => (a + d + total) % total);
  const dos = (n: number) => String(n).padStart(2, "0");
  const flecha = "grid h-10 w-10 place-items-center rounded-full text-white transition-colors hover:bg-white/10";

  return (
    <div
      ref={caja}
      role="group"
      aria-label="Precio, pago y plazo"
      onPointerEnter={(e) => e.pointerType === "mouse" && setEncima(true)}
      onPointerLeave={() => setEncima(false)}
      onFocus={() => setEncima(true)}
      onBlur={() => setEncima(false)}
      className={cn("v2-vidrio rounded-foto px-5 pb-5 pt-4 text-left", className)}
    >
      <span aria-hidden className="block h-0.5 overflow-hidden rounded-full bg-white/20">
        <span
          className="block h-full origin-left rounded-full bg-white transition-transform duration-700 ease-out"
          style={{ transform: `scaleX(${(actual + 1) / total})` }}
        />
      </span>
      <div className="mt-1.5 flex items-center justify-between">
        <div className="-ml-2.5 flex">
          <button type="button" aria-label="Ver el dato anterior" onClick={() => ir(-1)} className={flecha}>
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Ver el dato siguiente" onClick={() => ir(1)} className={flecha}>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <span className="text-sm font-medium tabular-nums text-white">
          {dos(actual + 1)}/{dos(total)}
        </span>
      </div>
      <ul className="mt-2 grid">
        {items.map((d, i) => (
          <li
            key={d.titulo}
            aria-hidden={i !== actual}
            className={cn("transition-[opacity,transform] duration-500 [grid-area:1/1]", i === actual ? "opacity-100" : "translate-y-2 opacity-0")}
          >
            <p className="text-v2-h3 text-white">{d.titulo}</p>
            <p className="mt-1 text-white/80">{d.texto}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
