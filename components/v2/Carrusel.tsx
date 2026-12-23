"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "./iconos";
import { cn } from "@/lib/utils";

/**
 * Tira de tarjetas que se desliza (D-221): scroll nativo con imán (dedo, rueda, teclado) y dos flechas en computador.
 * El título va en la misma línea de las flechas. La primera tarjeta se alinea con el contenido y la tira llega al borde.
 */
export default function Carrusel({ id, titulo, texto, nota, children }: { id: string; titulo: string; texto?: string; nota?: string; children: ReactNode }) {
  const tira = useRef<HTMLUListElement | null>(null);
  const barra = useRef<HTMLSpanElement | null>(null);
  const [borde, setBorde] = useState({ inicio: true, fin: false });

  const medir = useCallback(() => {
    const el = tira.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? el.scrollLeft / max : 0;
    if (barra.current) {
      const parte = Math.min(1, el.clientWidth / el.scrollWidth);
      barra.current.style.transform = `translateX(${(p * (1 - parte) * 100).toFixed(2)}%) scaleX(${parte.toFixed(3)})`;
    }
    const inicio = el.scrollLeft < 8;
    const fin = el.scrollLeft > max - 8;
    setBorde((b) => (b.inicio === inicio && b.fin === fin ? b : { inicio, fin }));
  }, []);

  useEffect(() => {
    const el = tira.current;
    if (!el) return;
    let raf = 0;
    const alMover = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(medir);
    };
    medir();
    el.addEventListener("scroll", alMover, { passive: true });
    const ro = new ResizeObserver(alMover);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", alMover);
      ro.disconnect();
    };
  }, [medir]);

  const mover = (dir: 1 | -1) => {
    const el = tira.current;
    if (!el) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.6), behavior: quieto ? "auto" : "smooth" });
  };

  const flecha = "v2-vidrio grid h-12 w-12 place-items-center rounded-full text-white transition-opacity disabled:opacity-35";

  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-20 overflow-hidden py-20 sm:py-28">
      <div className="mx-auto flex w-full max-w-v2 items-end justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 id={`${id}-titulo`} className="text-v2-h2 text-white">{titulo}</h2>
          {texto && <p className="mt-3 max-w-xl text-v2-lead text-fog">{texto}</p>}
        </div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button type="button" aria-label="Ver las anteriores" disabled={borde.inicio} onClick={() => mover(-1)} className={flecha}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Ver las siguientes" disabled={borde.fin} onClick={() => mover(1)} className={flecha}>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <ul ref={tira} tabIndex={0} aria-label={titulo} className="v2-tira mt-8 flex gap-3 overflow-x-auto sm:mt-10 sm:gap-4">
        {children}
      </ul>

      <div className="mx-auto flex w-full max-w-v2 flex-col gap-4 px-4 pt-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        {nota && <p className="text-sm text-fog-dim">{nota}</p>}
        <span aria-hidden className={cn("block h-px w-full overflow-hidden bg-white/12 sm:w-48", !nota && "sm:ml-auto")}>
          <span ref={barra} className="block h-full w-full origin-left scale-x-[0.25] bg-white" />
        </span>
      </div>
    </section>
  );
}
