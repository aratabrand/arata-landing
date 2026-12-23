"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Titulo from "./Titulo";
import { ArrowLeft, ArrowRight } from "./iconos";

const QUIETO = "(prefers-reduced-motion: reduce)";

/**
 * Una línea del carrusel (D-222). Es scroll nativo: se mueve con el dedo, la rueda, el teclado o arrastrando con el mouse.
 * Encima de eso avanza sola, despacio y sin fin: la tira se repite (copias con aria-hidden, solo en el navegador) y la
 * posición salta una vuelta completa sin que se note. Se detiene con el mouse encima, con el foco, mientras se toca y
 * un momento después; y solo trabaja cuando está en pantalla. Con «reducir movimiento» queda quieta, sin copias.
 */
function Fila({ sentido, etiqueta, children }: { sentido: 1 | -1; etiqueta: string; children: ReactNode }) {
  const caja = useRef<HTMLDivElement | null>(null);
  const [copias, setCopias] = useState(0);

  // Copias necesarias para que la vuelta no muestre un hueco, según el ancho de la pantalla.
  useEffect(() => {
    const el = caja.current;
    if (!el || window.matchMedia(QUIETO).matches) return;
    const contar = () => {
      const vuelta = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0;
      if (vuelta) setCopias(Math.ceil(el.clientWidth / vuelta) + 1);
    };
    contar();
    const ro = new ResizeObserver(contar);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = caja.current;
    if (!el || !copias) return;
    const tactil = window.matchMedia("(hover: none)").matches;
    const velocidad = (tactil ? 18 : 26) * sentido; // px por segundo
    let vuelta = (el.firstElementChild as HTMLElement).offsetWidth;
    let x = vuelta;
    let puesto = x;
    let encima = false;
    let agarrado = false;
    let ultima = 0; // última vez que la movió la persona
    let antes = 0;
    let raf = 0;
    let marcada: Element | null = null;
    let revisar = 0;
    el.scrollLeft = x;

    const normal = (v: number) => (((v % vuelta) + vuelta) % vuelta) + vuelta;
    const paso = (ahora: number) => {
      const dt = Math.min(64, ahora - antes) / 1000;
      antes = ahora;
      if (!encima && !agarrado && ahora - ultima > 1400) {
        x = normal(x + velocidad * dt);
        el.scrollLeft = x;
        puesto = el.scrollLeft;
      }
      // En celular no hay mouse: se resalta la tarjeta que va pasando por el centro.
      if (tactil && ahora - revisar > 160) {
        revisar = ahora;
        const r = el.getBoundingClientRect();
        const nueva = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest("[data-tarjeta]") ?? null;
        if (nueva !== marcada && (!nueva || el.contains(nueva))) {
          marcada?.removeAttribute("data-activa");
          nueva?.setAttribute("data-activa", "");
          marcada = nueva;
        }
      }
      raf = requestAnimationFrame(paso);
    };

    const alMover = () => {
      if (Math.abs(el.scrollLeft - puesto) < 1.5) return;
      x = puesto = el.scrollLeft;
      ultima = performance.now();
    };
    const entra = (e: PointerEvent) => e.pointerType === "mouse" && (encima = true);
    const sale = () => (encima = false);
    const foco = () => (encima = el.matches(":focus-visible"));
    const toca = () => (agarrado = true);
    const suelta = () => {
      agarrado = false;
      ultima = performance.now();
    };

    // La rueda, el teclado y las flechas mueven con suavidad: el avance se quita de en medio desde el primer momento
    const cede = () => (ultima = performance.now());

    // Arrastrar con el mouse (el dedo ya lo hace el navegador)
    let desde: { x: number; s: number } | null = null;
    const baja = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      desde = { x: e.clientX, s: el.scrollLeft };
      el.setPointerCapture(e.pointerId);
    };
    const arrastra = (e: PointerEvent) => {
      if (desde) el.scrollLeft = desde.s - (e.clientX - desde.x);
    };
    const sube = () => (desde = null);

    const io = new IntersectionObserver(([v]) => {
      cancelAnimationFrame(raf);
      if (!v.isIntersecting) return;
      antes = performance.now();
      raf = requestAnimationFrame(paso);
    });
    const ro = new ResizeObserver(() => {
      vuelta = (el.firstElementChild as HTMLElement).offsetWidth;
    });
    io.observe(el);
    ro.observe(el);
    el.addEventListener("scroll", alMover, { passive: true });
    el.addEventListener("pointerenter", entra);
    el.addEventListener("pointerleave", sale);
    el.addEventListener("focus", foco);
    el.addEventListener("blur", sale);
    el.addEventListener("touchstart", toca, { passive: true });
    el.addEventListener("touchend", suelta);
    el.addEventListener("touchcancel", suelta);
    for (const ev of ["wheel", "keydown", "v2-mover"]) el.addEventListener(ev, cede, { passive: true });
    el.addEventListener("pointerdown", baja);
    el.addEventListener("pointermove", arrastra);
    el.addEventListener("pointerup", sube);
    el.addEventListener("pointercancel", sube);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      marcada?.removeAttribute("data-activa");
      el.removeEventListener("scroll", alMover);
      el.removeEventListener("pointerenter", entra);
      el.removeEventListener("pointerleave", sale);
      el.removeEventListener("focus", foco);
      el.removeEventListener("blur", sale);
      el.removeEventListener("touchstart", toca);
      el.removeEventListener("touchend", suelta);
      el.removeEventListener("touchcancel", suelta);
      for (const ev of ["wheel", "keydown", "v2-mover"]) el.removeEventListener(ev, cede);
      el.removeEventListener("pointerdown", baja);
      el.removeEventListener("pointermove", arrastra);
      el.removeEventListener("pointerup", sube);
      el.removeEventListener("pointercancel", sube);
    };
  }, [copias, sentido]);

  const lista = "flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4";
  return (
    <div ref={caja} role="group" tabIndex={0} aria-label={etiqueta} className="v2-tira flex overflow-x-auto">
      <ul className={lista}>{children}</ul>
      {Array.from({ length: copias }, (_, i) => (
        <ul key={i} aria-hidden className={lista}>
          {children}
        </ul>
      ))}
    </div>
  );
}

/** «Lo que incluye» en dos líneas que avanzan en sentido contrario (D-222). */
export default function Carrusel({ id, titulo, texto, nota, filas }: { id: string; titulo: string; texto?: string; nota?: string; filas: ReactNode[] }) {
  const cuerpo = useRef<HTMLDivElement | null>(null);
  const mover = (dir: 1 | -1) => {
    const quieto = window.matchMedia(QUIETO).matches;
    cuerpo.current?.querySelectorAll<HTMLElement>(".v2-tira").forEach((el, i) => {
      el.dispatchEvent(new Event("v2-mover"));
      el.scrollBy({ left: dir * (i % 2 ? -1 : 1) * Math.max(280, el.clientWidth * 0.4), behavior: quieto ? "auto" : "smooth" });
    });
  };
  const flecha = "v2-vidrio grid h-12 w-12 place-items-center rounded-full text-white";

  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-20 overflow-hidden py-20 sm:py-28">
      <div className="mx-auto flex w-full max-w-v2 items-end justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Titulo id={`${id}-titulo`} texto={titulo} />
          {texto && <p className="mt-3 max-w-xl text-v2-lead text-fog">{texto}</p>}
        </div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button type="button" aria-label="Ver las anteriores" onClick={() => mover(-1)} className={flecha}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Ver las siguientes" onClick={() => mover(1)} className={flecha}>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div ref={cuerpo} className="mt-8 space-y-3 sm:mt-10 sm:space-y-4">
        {filas.map((f, i) => (
          <Fila key={i} sentido={i % 2 ? -1 : 1} etiqueta={`${titulo}, línea ${i + 1}`}>
            {f}
          </Fila>
        ))}
      </div>

      {nota && <p className="mx-auto w-full max-w-v2 px-4 pt-5 text-sm text-fog-dim sm:px-6 lg:px-8">{nota}</p>}
    </section>
  );
}
