"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Fondo del primer pantallazo del Inicio (D-221): Ghost Fibers de React Bits con los colores que eligió Sergio.
// - Es decoración: se pide cuando la página ya cargó y el navegador está libre, para no demorar el título (LCP).
// - En celular va con menos hilos y resolución 1. Se detiene solo al salir de pantalla o cambiar de pestaña,
//   y con «reducir movimiento» queda quieto (lo hace el componente).
const GhostFibers = dynamic(() => import("@/components/ui/ghost-fibers"), { ssr: false });

export default function FondoFibras() {
  const [listo, setListo] = useState<"" | "pc" | "cel">("");
  useEffect(() => {
    let espera = 0;
    const arrancar = () => {
      espera = window.setTimeout(() => setListo(window.matchMedia("(min-width: 768px)").matches ? "pc" : "cel"), 1200);
    };
    if (document.readyState === "complete") arrancar();
    else window.addEventListener("load", arrancar, { once: true });
    return () => {
      window.removeEventListener("load", arrancar);
      window.clearTimeout(espera);
    };
  }, []);
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem] [mask-image:linear-gradient(to_bottom,#000_55%,transparent)] lg:h-[54rem]"
    >
      {/* Sombra detrás del texto: las fibras se ven a los lados y el título y el párrafo se leen limpios */}
      <span
        className="absolute inset-0 z-10"
        style={{ background: "radial-gradient(ellipse 40rem 20rem at 50% 18rem, rgba(2,1,4,0.66) 35%, rgba(2,1,4,0.42) 65%, transparent)" }}
      />
      {listo && (
        <GhostFibers
          glowColor="#ffffff"
          lineColor="#8effb0"
          secondaryColor="#1b0450"
          waves={1.35}
          grain={0}
          vignette={0}
          brightness={1.3}
          pulseOnClick={false}
          threads={listo === "pc" ? 72 : 44}
          layers={listo === "pc" ? 3 : 2}
          dpr={listo === "pc" ? undefined : 1}
        />
      )}
    </div>
  );
}
