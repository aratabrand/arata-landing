"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import type FoldTextTipo from "@/components/ui/fold-text";

type Fold = ComponentType<Parameters<typeof FoldTextTipo>[0]>;

/**
 * Título de sección que se despliega letra por letra al llegar a él (D-222, FoldText de React Bits).
 * - El servidor siempre entrega el título completo y visible: Google, los lectores de pantalla y quien no tiene
 *   JavaScript leen el texto normal. Solo se parte en letras si todavía está por debajo de la pantalla.
 * - FoldText y gsap se piden al acercarse al primer título: no pesan al abrir la página.
 * - El <h1> de cada página no se anima (es el LCP). Con «reducir movimiento» no se anima nada.
 * - En pantallas táctiles, al terminar vuelve a ser texto normal; con mouse, las letras se doblan al pasar.
 */
export default function Titulo({ id, texto, className }: { id?: string; texto: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [Fold, setFold] = useState<Fold | null>(null);
  const [mouse, setMouse] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const porVer = () => el.getBoundingClientRect().top > window.innerHeight * 0.95;
    if (!porVer()) return;
    let vivo = true;
    // Se prepara cuando falta algo más de una pantalla para llegar: nada de esto corre al abrir la página.
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const m = await import("@/components/ui/fold-text");
        if (!vivo || !porVer()) return;
        setMouse(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
        setFold(() => m.default);
      },
      { rootMargin: "0px 0px 120% 0px" }
    );
    const mirar = () => io.observe(el);
    if (document.readyState === "complete") mirar();
    else window.addEventListener("load", mirar, { once: true });
    return () => {
      vivo = false;
      io.disconnect();
      window.removeEventListener("load", mirar);
    };
  }, []);

  return (
    <h2 ref={ref} id={id} className={className ?? "text-v2-h2 text-white"}>
      {Fold ? (
        <Fold
          text={texto}
          // Escalonado de 45 ms por letra; en títulos largos se acorta para que no pase de un segundo.
          stagger={Math.min(0.045, 1 / texto.length)}
          hoverRefold={mouse}
          alTerminar={mouse ? undefined : () => setFold(null)}
        />
      ) : (
        texto
      )}
    </h2>
  );
}
