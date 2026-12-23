"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Container } from "./primitives";
import { cn } from "@/lib/utils";
import type { Persona } from "@/content/equipo";

// Equipo (D-219, referencia sizzle «The five you meet first»): nombres enormes en filas; al pasar el
// mouse, la foto de esa persona sale inclinada y sigue el cursor, con una hoja lima detrás.
// En celular (sin mouse) la foto va fija al lado de cada nombre y entra al llegar a la pantalla.
// Solo transform y opacity; el movimiento se escribe directo en el estilo, sin volver a pintar React.

function Retrato({ p, sizes }: { p: Persona; sizes: string }) {
  if (p.foto) return <Image src={p.foto} alt={`Foto de ${p.nombre}`} fill sizes={sizes} className="object-cover object-top" />;
  // Mientras llega la foto real (nunca se usa la cara de otra persona)
  return (
    <span className="absolute inset-0 grid place-items-center bg-ink text-center text-sm font-medium text-[#fff]">
      Aquí va la
      <br />
      foto de {p.nombre}
    </span>
  );
}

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
      // Se queda entre el nombre y la presentación: nunca tapa el texto
      mx = Math.min(r.width * 0.675 - 290, Math.max(r.width * 0.36, e.clientX - r.left + 36));
      my = e.clientY - r.top - 190;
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
    <section aria-labelledby="equipo" className="v2-clara py-20 sm:py-32">
      <Container>
        <div className="grid gap-5 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
          <h2 id="equipo" className="max-w-2xl font-display text-[clamp(2.3rem,6vw,4.75rem)] font-bold leading-[0.98] tracking-display text-ink">
            {titulo}
          </h2>
          <p className="max-w-sm text-v2-lead text-grafito lg:justify-self-end">{texto}</p>
        </div>

        <ul ref={lista} className="relative mt-12 border-t border-ink/15 sm:mt-16">
          {personas.map((p, i) => (
            <li
              key={p.nombre}
              onMouseEnter={() => {
                setActual(i);
                setUltima(i);
              }}
              className="group grid grid-cols-[1fr_7.5rem] items-center gap-5 border-b border-ink/15 py-7 sm:grid-cols-[1fr_11rem] lg:grid-cols-[1.35fr_0.65fr] lg:gap-10 lg:py-9"
            >
              <div>
                <h3
                  className={cn(
                    "font-display text-[clamp(2.4rem,8vw,6.5rem)] font-bold leading-[0.95] tracking-display text-ink transition-[transform,opacity] duration-300",
                    actual === i && "lg:translate-x-5",
                    actual !== null && actual !== i && "lg:opacity-25"
                  )}
                >
                  {p.nombre}
                </h3>
                <p className="mt-2 font-semibold text-ink lg:hidden">{p.cargo}</p>
                <p className="mt-1 leading-relaxed text-grafito lg:hidden">{p.texto}</p>
              </div>
              {/* Celular y tableta: foto fija */}
              <div className="relative aspect-[4/5] rotate-[3deg] self-start lg:hidden">
                <span aria-hidden className="absolute inset-0 -rotate-[7deg] rounded-[18px] bg-lime" />
                <div className="relative h-full overflow-hidden rounded-[18px] bg-ink">
                  <Retrato p={p} sizes="180px" />
                </div>
              </div>
              <div className="hidden lg:block">
                <p className="font-semibold text-ink">{p.cargo}</p>
                <p className="mt-1.5 leading-relaxed text-grafito">{p.texto}</p>
              </div>
            </li>
          ))}
          <li aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
            <div ref={tarjeta} className="absolute left-0 top-0 w-[280px] will-change-transform">
              <div className={cn("transition-[transform,opacity] duration-300 ease-out", actual === null ? "scale-75 opacity-0" : "scale-100 opacity-100")}>
                <span className="absolute inset-0 -rotate-[8deg] rounded-[26px] bg-lime" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] bg-ink shadow-[0_40px_80px_-30px_rgba(3,1,11,0.6)]">
                  {personas.map((p, i) => (
                    <div key={p.nombre} className={cn("absolute inset-0 transition-opacity duration-200", i === ultima ? "opacity-100" : "opacity-0")}>
                      <Retrato p={p} sizes="280px" />
                    </div>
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
