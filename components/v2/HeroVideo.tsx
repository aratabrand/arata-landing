"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "./iconos";

// Video de fondo de la portada (D-219). El póster lo pinta el servidor (es lo primero que se ve) y el
// video se pide DESPUÉS de que la página cargó, así no compite con el texto ni con el póster.
// Sin video con movimiento reducido o ahorro de datos. Botón para pausarlo (accesibilidad).
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    const ahorro = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (ahorro || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setTimeout>;
    const pedir = () => {
      t = setTimeout(() => setSrc(window.matchMedia("(max-width: 767px)").matches ? "/video/portada-cel.mp4" : "/video/portada.mp4"), 1500);
    };
    if (document.readyState === "complete") pedir();
    else window.addEventListener("load", pedir, { once: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("load", pedir);
    };
  }, []);

  // Fuera de pantalla se pausa solo
  useEffect(() => {
    const el = ref.current;
    if (!el || !src) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !pausado) el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [src, pausado]);

  if (!src) return null;
  return (
    <>
      <video
        ref={ref}
        src={src}
        muted
        loop
        playsInline
        aria-hidden
        tabIndex={-1}
        onPlaying={() => setVisible(true)}
        onError={() => setSrc(null)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${visible ? "opacity-100" : "opacity-0"}`}
      />
      <button
        type="button"
        onClick={() => setPausado((p) => !p)}
        aria-label={pausado ? "Reproducir el video de fondo" : "Pausar el video de fondo"}
        className="absolute right-4 top-24 z-20 grid h-11 w-11 place-items-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/70 sm:right-6 lg:bottom-8 lg:right-8 lg:top-auto"
      >
        {pausado ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
      </button>
    </>
  );
}
