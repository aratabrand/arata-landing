"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Fondo de la portada del Inicio (D-223): GradientBlinds de React Bits con los valores que eligió Sergio.
// - Es decoración: se pide cuando la página ya cargó y el navegador está libre, para no demorar el título (LCP).
// - En celular va a resolución 1. Se detiene solo al salir de pantalla o cambiar de pestaña, y con «reducir movimiento»
//   queda quieto (lo hace el componente).
// - Sin tarjeta gráfica (equipos viejos y los servidores que miden la velocidad) va una imagen fija del mismo fondo
//   (public/portada-*.webp): dibujarlo con el procesador bloqueaba la página medio segundo.
const GradientBlinds = dynamic(() => import("@/components/ui/gradient-blinds"), { ssr: false });
const COLORES = ["#b6ff00", "#7d53ff"];

export default function FondoPortada() {
  const [listo, setListo] = useState<"" | "pc" | "cel">("");
  const [fija, setFija] = useState(false);
  useEffect(() => {
    let espera = 0;
    const arrancar = () => {
      espera = window.setTimeout(() => setListo(window.matchMedia("(min-width: 768px)").matches ? "pc" : "cel"), 900);
    };
    if (document.readyState === "complete") arrancar();
    else window.addEventListener("load", arrancar, { once: true });
    return () => {
      window.removeEventListener("load", arrancar);
      window.clearTimeout(espera);
    };
  }, []);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {listo && fija && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/portada-${listo}.webp`} alt="" decoding="async" className="absolute inset-0 h-full w-full animate-fade-up object-cover" />
      )}
      {listo && !fija && (
        <GradientBlinds
          gradientColors={COLORES}
          angle={20}
          blindCount={16}
          blindMinWidth={60}
          spotlightRadius={0.5}
          shine={0.4}
          relief={0.5}
          glow={0.4}
          sway={0.35}
          hoverTilt={0.6}
          clickEffect="ripple"
          noise={0.3}
          lightColor="#281d1d"
          sinGrafica={() => setFija(true)}
          dpr={listo === "pc" ? undefined : 1}
        />
      )}
      {/* Sombra detrás de los textos: el centro queda libre para el fondo */}
      <span className="v2-sombra-portada absolute inset-0" />
    </div>
  );
}
