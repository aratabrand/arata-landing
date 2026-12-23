"use client";

// FoldText de React Bits (https://reactbits.dev, licencia MIT + Commons Clause), pasado a TypeScript (D-222).
// Cambios frente al original: solo el estilo «paper» (el que eligió Sergio); IntersectionObserver en vez de
// ScrollTrigger (regla del proyecto: nada de listeners de scroll por elemento, y pesa menos); la letra se hereda
// del título; el espacio que no se parte («$ 1.400.000») se respeta, y avisa al terminar (`alTerminar`).
// No se usa directo: lo carga `components/v2/Titulo.tsx` cuando el título todavía no se ha visto.

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";

const HINGES = {
  top: { origin: "50% 0%", axis: "rotateX", sign: -1 },
  bottom: { origin: "50% 100%", axis: "rotateX", sign: 1 },
  left: { origin: "0% 50%", axis: "rotateY", sign: 1 },
  right: { origin: "100% 50%", axis: "rotateY", sign: -1 },
} as const;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

type Piece = { element: HTMLElement; t: number; r: number; aim: number };

export default function FoldText({
  text,
  hinge = "top",
  duration = 0.65,
  stagger = 0.045,
  foldAngle = 92,
  ease = "power3.out",
  perspective = 700,
  creaseShading = 0.55,
  hoverRefold = false,
  refoldRadius = 140,
  refoldAngle = 45,
  alTerminar,
}: {
  text: string;
  hinge?: keyof typeof HINGES;
  duration?: number;
  stagger?: number;
  foldAngle?: number;
  ease?: string;
  perspective?: number;
  creaseShading?: number;
  hoverRefold?: boolean;
  refoldRadius?: number;
  refoldAngle?: number;
  alTerminar?: () => void;
}) {
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const fin = useRef(alTerminar);
  useEffect(() => {
    fin.current = alTerminar;
  });

  const segments = useMemo(
    () =>
      // Solo espacio normal y salto de línea separan palabras: el espacio duro se queda dentro de la suya.
      text.split(/([ \n]+)/).map((part, i) => {
        if (!part) return null;
        if (/^[ \n]+$/.test(part)) return part;
        return (
          <span className="fold-text-word" key={i}>
            {Array.from(part).map((char, k) => (
              <span className="fold-text-segment" key={k}>
                <span className="fold-text-piece" data-fold-text={char} style={{ opacity: 0 }}>
                  {char}
                </span>
              </span>
            ))}
          </span>
        );
      }),
    [text]
  );

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const { axis, sign, origin } = HINGES[hinge];
    const unfold = gsap.parseEase(ease);
    const pieces: Piece[] = Array.from(root.querySelectorAll<HTMLElement>(".fold-text-piece")).map((element) => {
      element.style.transformOrigin = origin;
      return { element, t: 0, r: 0, aim: 0 };
    });
    if (!pieces.length) return;

    const render = () => {
      for (const p of pieces) {
        const tilt = hoverRefold ? p.r * refoldAngle : 0;
        const progress = unfold(p.t);
        p.element.style.transform = `${axis}(${sign * ((1 - progress) * foldAngle + tilt)}deg)`;
        p.element.style.opacity = String(clamp(progress, 0, 1));
        p.element.style.setProperty("--fold-crease", String(creaseShading * clamp(1 - progress + tilt / 90, 0, 1)));
      }
    };
    render();

    let timeline: gsap.core.Timeline | null = null;
    let visible = false;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (!visible || timeline) return;
        timeline = gsap.timeline({ onUpdate: render, onComplete: () => fin.current?.() });
        timeline.to(pieces, { t: 1, duration, ease: "none", stagger });
      },
      { rootMargin: "0px 0px -18% 0px" }
    );
    io.observe(root);

    // Las letras cerca del cursor se doblan un poco y vuelven.
    let pointer: { x: number; y: number } | null = null;
    let relaxing = false;
    const relax = (_time: number, deltaTime: number) => {
      const step = Math.min(deltaTime, 64) / 1000;
      let moving = false;
      for (const p of pieces) {
        p.r += (p.aim - p.r) * (1 - Math.exp(-(p.aim > p.r ? 14 : 6) * step));
        if (Math.abs(p.aim - p.r) > 0.001) moving = true;
        else p.r = p.aim;
      }
      render();
      if (!moving) {
        gsap.ticker.remove(relax);
        relaxing = false;
      }
    };
    const aim = () => {
      const box = root.getBoundingClientRect();
      const near =
        pointer &&
        pointer.x > box.left - refoldRadius &&
        pointer.x < box.right + refoldRadius &&
        pointer.y > box.top - refoldRadius &&
        pointer.y < box.bottom + refoldRadius;
      let changed = false;
      for (const p of pieces) {
        let value = 0;
        if (near && pointer) {
          const r = (p.element.parentElement as HTMLElement).getBoundingClientRect();
          const d = Math.hypot(r.left + r.width / 2 - pointer.x, r.top + r.height / 2 - pointer.y) / refoldRadius;
          if (d < 1) value = 1 - d * d * (3 - 2 * d);
        }
        if (value !== p.aim) changed = true;
        p.aim = value;
      }
      if (changed && !relaxing) {
        relaxing = true;
        gsap.ticker.add(relax);
      }
    };
    const onMove = (e: PointerEvent) => {
      if (!visible) return;
      pointer = { x: e.clientX, y: e.clientY };
      aim();
    };
    const onLeave = () => {
      pointer = null;
      aim();
    };
    if (hoverRefold) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      gsap.ticker.remove(relax);
      timeline?.kill();
    };
  }, [segments, hinge, duration, stagger, foldAngle, ease, creaseShading, hoverRefold, refoldRadius, refoldAngle]);

  return (
    <span ref={rootRef} style={{ ["--fold-perspective" as string]: `${perspective}px` }}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{segments}</span>
    </span>
  );
}
