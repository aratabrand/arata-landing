"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import type { Persona } from "@/content/equipo";
import { cn } from "@/lib/utils";
import { Container } from "./primitives";
import Titulo from "./Titulo";

// Equipo (D-223; nació en D-219 con la referencia sizzle «The five you meet first»): nombres grandes en filas; al pasar
// el mouse, la foto de esa persona sale inclinada y sigue el cursor, con una hoja lima detrás.
// En celular y tableta (sin mouse) la foto va fija al lado de cada nombre.
// Solo transform y opacity; el movimiento se escribe directo en el estilo, sin volver a pintar React.

const ANCHO = 264;

export default function Equipo({ titulo, texto, personas }: { titulo: string; texto: string; personas: Persona[] }) {
  const lista = useRef<HTMLUListElement>(null);
  const tarjeta = useRef<HTMLDivElement>(null);
  const [actual, setActual] = useState<number | null>(null);
  const [ultima, setUltima] = useState(0);

  useEffect(() => {
    const ul = lista.current;
    const t = tarjeta.current;
    if (!ul || !t || !window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0, y = 0, mx = 0, my = 0, raf = 0, dentro = false;
    const paso = () => {
      const vx = mx - x;
      x += vx * 0.14;
      y += (my - y) * 0.14;
      t.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${Math.max(-9, Math.min(9, vx * 0.05 + 3)).toFixed(2)}deg)`;
      raf = dentro || Math.abs(vx) > 0.5 ? requestAnimationFrame(paso) : 0;
    };
    const mover = (e: MouseEvent) => {
      const r = ul.getBoundingClientRect();
      // Entre el nombre y el cargo: nunca tapa el texto
      const nombres = [...ul.querySelectorAll<HTMLElement>("[data-nombre]")].map((n) => n.offsetWidth);
      const min = Math.max(...nombres) + 44;
      const max = Math.max(min, r.width - 272 - ANCHO - 24);
      mx = Math.min(max, Math.max(min, e.clientX - r.left - ANCHO / 2));
      my = e.clientY - r.top - 170;
      if (quieto) return void (t.style.transform = `translate3d(${mx}px, ${my}px, 0)`);
      if (!dentro) {
        x = mx - 60;
        y = my + 20;
      }
      dentro = true;
      if (!raf) raf = requestAnimationFrame(paso);
    };
    const salir = () => {
      dentro = false;
      setActual(null);
    };
    ul.addEventListener("mousemove", mover);
    ul.addEventListener("mouseleave", salir);
    return () => {
      ul.removeEventListener("mousemove", mover);
      ul.removeEventListener("mouseleave", salir);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section aria-labelledby="equipo" className="py-20 sm:py-28">
      <Container>
        <div className="grid gap-5 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
          <div className="max-w-2xl">
            <Titulo id="equipo" texto={titulo} />
          </div>
          <p className="max-w-sm text-fog lg:justify-self-end">{texto}</p>
        </div>

        <ul ref={lista} className="relative mt-12 border-t border-white/12 sm:mt-16">
          {personas.map((p, i) => (
            <li
              key={p.nombre}
              onMouseEnter={() => {
                setActual(i);
                setUltima(i);
              }}
              className="border-b border-white/12"
            >
              <Reveal className="grid grid-cols-[1fr_7rem] items-center gap-5 py-7 sm:grid-cols-[1fr_10rem] lg:grid-cols-[1fr_16rem] lg:items-end lg:gap-4 lg:py-8">
                <div>
                  <h3
                    data-nombre
                    className={cn(
                      "text-v2-h2 text-white transition-[transform,opacity,color] duration-300 lg:w-max lg:text-v2-hero",
                      actual === i && "lg:translate-x-5 lg:text-lime",
                      actual !== null && actual !== i && "lg:opacity-30"
                    )}
                  >
                    {p.nombre}
                  </h3>
                  <p className="mt-2 text-fog lg:hidden">{p.cargo}</p>
                </div>
                {/* Celular y tableta: foto fija */}
                <div className="relative mr-1.5 aspect-[4/5] rotate-[3deg] lg:hidden">
                  <span aria-hidden className="absolute inset-0 -rotate-[7deg] rounded-foto bg-lime" />
                  <div className="relative h-full overflow-hidden rounded-foto bg-surface-3">
                    <Image src={p.foto} alt={`Foto de ${p.nombre}`} fill sizes="160px" className="object-cover object-top" />
                  </div>
                </div>
                <p className={cn("hidden pb-2.5 text-right transition-colors duration-300 lg:block", actual === i ? "text-white" : "text-fog")}>{p.cargo}</p>
              </Reveal>
            </li>
          ))}
          <li aria-hidden className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
            <div ref={tarjeta} className="absolute left-0 top-0 will-change-transform" style={{ width: ANCHO }}>
              <div className={cn("transition-[transform,opacity] duration-300 ease-out", actual === null ? "scale-75 opacity-0" : "scale-100 opacity-100")}>
                <span className="absolute inset-0 -rotate-[8deg] rounded-card bg-lime" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-surface-3 shadow-[0_40px_80px_-30px_rgba(3,1,11,0.6)]">
                  {personas.map((p, i) => (
                    <Image
                      key={p.nombre}
                      src={p.foto}
                      alt=""
                      fill
                      sizes={`${ANCHO}px`}
                      className={cn("object-cover object-top transition-opacity duration-200", i === ultima ? "opacity-100" : "opacity-0")}
                    />
                  ))}
                </div>
              </div>
            </div>
          </li>
        </ul>
      </Container>
    </section>
  );
}
