"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "./iconos";
import { cn } from "@/lib/utils";

// Carrusel grande del portafolio (D-219, referencia jords.co.uk): una tarjeta casi del ancho de la
// pantalla y la siguiente asomada. El desplazamiento es el del navegador (scroll-snap): se arrastra con
// el dedo, con las flechas o con el teclado. Las tarjetas llegan ya hechas desde el servidor.
export default function ShowcaseCarousel({ titulo, children, etiquetas }: { titulo: ReactNode; children: ReactNode[]; etiquetas: string[] }) {
  const pista = useRef<HTMLUListElement>(null);
  const [actual, setActual] = useState(0);

  useEffect(() => {
    const ul = pista.current;
    if (!ul) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActual(Array.from(ul.children).indexOf(e.target))),
      { root: ul, threshold: 0.6 }
    );
    Array.from(ul.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  const ir = (i: number) => {
    const ul = pista.current;
    const el = ul?.children[i] as HTMLElement | undefined;
    if (!ul || !el) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ul.scrollTo({ left: el.offsetLeft - (ul.children[0] as HTMLElement).offsetLeft, behavior: quieto ? "auto" : "smooth" });
  };

  const flecha = "grid h-12 w-12 place-items-center rounded-full border border-white/16 text-white transition-colors hover:bg-white hover:text-ink disabled:pointer-events-none disabled:opacity-30";
  return (
    <>
      <div className="mx-auto flex w-full max-w-v2 items-end justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {titulo}
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button type="button" className={flecha} aria-label="Proyecto anterior" disabled={actual === 0} onClick={() => ir(actual - 1)}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button type="button" className={flecha} aria-label="Proyecto siguiente" disabled={actual === children.length - 1} onClick={() => ir(actual + 1)}>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <ul ref={pista} tabIndex={0} aria-label="Proyectos" className="v2-pista mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:mt-14 sm:gap-6">
        {children.map((c, i) => (
          <li key={etiquetas[i]} className="w-[88vw] shrink-0 snap-start sm:w-[min(80vw,1040px)]">
            {c}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-center gap-2 sm:hidden" aria-hidden>
        {children.map((_, i) => (
          <span key={i} className={cn("h-1.5 rounded-full transition-[width,background-color]", i === actual ? "w-6 bg-white" : "w-1.5 bg-white/30")} />
        ))}
      </div>
    </>
  );
}
