"use client";

// ActivityRibbon de React Bits (https://reactbits.dev, licencia MIT + Commons Clause), pasado a TypeScript (D-222).
// Solo cambian los colores (lima y los grises del sitio, siempre oscuro), los números en español y el ancho, que
// llena la tarjeta donde va. Se recorre con el mouse, el dedo o las flechas del teclado.

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import "./activity-ribbon.css";

export type ActivityPoint = { label: string; value: number };
type Lectura = { text: string; index: number };

const format = new Intl.NumberFormat("es-CO");
const compact = new Intl.NumberFormat("es-CO", { notation: "compact", maximumFractionDigits: 2 });
const formatear = (v: number) => format.format(v);
const clamp = (i: number, n: number) => Math.max(0, Math.min(n - 1, Math.round(i)));
// En el servidor no hay pantalla que medir
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** El número grande, que rueda de un valor al siguiente. */
function Readout({ text, index, measure }: Lectura & { measure: string }) {
  const [roll, setRoll] = useState({ from: { text, index }, to: { text, index }, direction: 1, position: 0, velocity: 0 });
  const target = useRef<Lectura>({ text, index });
  const start = useRef(() => {});

  useIsoLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wheel = { from: target.current, to: target.current, direction: 1, position: 0, velocity: 0 };
    let frame = 0;
    let last = 0;
    function settle() {
      cancelAnimationFrame(frame);
      frame = 0;
      wheel.from = wheel.to = target.current;
      wheel.position = wheel.velocity = 0;
      setRoll({ ...wheel });
    }
    function tick(now: number) {
      const goal = target.current;
      const reverse = (goal.index - wheel.from.index) * wheel.direction < 0;
      const dest = goal.text === wheel.from.text ? 0 : goal.text === wheel.to.text ? 1 : reverse ? -1 : 2;
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      const rate = dest === 2 || dest === -1 ? 18 : 27;
      const distance = wheel.position - dest;
      const slope = wheel.velocity + rate * distance;
      const decay = Math.exp(-rate * dt);
      wheel.position = dest + (distance + slope * dt) * decay;
      wheel.velocity = (wheel.velocity - rate * slope * dt) * decay;
      if (dest === 2 && wheel.position >= 1) {
        wheel.from = wheel.to;
        wheel.to = goal;
        wheel.position -= 1;
      } else if (dest === -1 && wheel.position <= 0) {
        wheel.to = wheel.from;
        wheel.from = goal;
        wheel.position += 1;
      }
      if ((dest === 0 && wheel.position < 0.002) || (dest === 1 && wheel.position > 0.998)) {
        settle();
        return;
      }
      setRoll({ ...wheel });
      frame = requestAnimationFrame(tick);
    }
    start.current = () => {
      const next = target.current;
      if (reduced.matches) {
        settle();
        return;
      }
      if (frame) {
        if (wheel.position < 0.03 && (next.index - wheel.from.index) * wheel.direction > 0) wheel.to = next;
        return;
      }
      if (next.text === wheel.from.text) {
        wheel.from = next;
        return;
      }
      wheel.direction = next.index >= wheel.from.index ? 1 : -1;
      wheel.to = next;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    reduced.addEventListener("change", settle);
    return () => {
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", settle);
    };
  }, []);

  useIsoLayoutEffect(() => {
    target.current = { text, index };
    start.current();
  }, [text, index]);

  const before = Array.from(roll.from.text);
  const after = Array.from(roll.to.text);
  const aligned = before.length === after.length;
  const blur = Math.min(1.05, Math.abs(roll.velocity) * 0.072);
  const style = (offset: number): CSSProperties => {
    const y = (offset - roll.position) * roll.direction;
    return {
      transform: `translateY(${y * 84}%) scaleY(${1 - y * y * 0.15})`,
      opacity: Math.min(1, (1 - Math.abs(y)) * 2.5),
      filter: blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : undefined,
    };
  };
  return (
    <span className="activity-ribbon__number" data-measure={measure}>
      <span className="activity-ribbon__digits">
        {(aligned ? before : [roll.from.text]).map((char, i) => {
          const next = aligned ? after[i] : roll.to.text;
          return (
            <span className="activity-ribbon__glyph" key={i}>
              {char === next ? (
                char
              ) : (
                <>
                  <span className="activity-ribbon__digit" style={style(0)}>
                    {char}
                  </span>
                  <span className="activity-ribbon__ghost" style={style(1)} data-in={next} />
                </>
              )}
            </span>
          );
        })}
      </span>
    </span>
  );
}

function trace(data: ActivityPoint[]) {
  const values = data.map((p) => Math.max(0, p.value));
  const peak = Math.max(0, ...values) || 1;
  const order = 10 ** Math.floor(Math.log10(peak));
  const top = Math.ceil(peak / order) * order;
  const last = values.length - 1;
  const y = values.map((v) => 100 - (v / top) * 100);
  const tangent = y.map((v, i) => {
    const left = v - y[i - 1];
    const right = y[i + 1] - v;
    if (i === 0) return right;
    if (i === last) return left;
    return left * right > 0 ? (2 * left * right) / (left + right) : 0;
  });
  const step = 1000 / Math.max(1, last);
  const d = y
    .map((v, i) =>
      i === 0
        ? `M0 ${v}`
        : `C${(i - 2 / 3) * step} ${y[i - 1] + tangent[i - 1] / 3} ${(i - 1 / 3) * step} ${v - tangent[i] / 3} ${i * step} ${v}`
    )
    .join("");
  const sampleY = (f: number) => {
    if (last < 1) return y[0] ?? 100;
    const i = Math.min(Math.floor(f * last), last - 1);
    const u = f * last - i;
    return y[i] + (y[i + 1] - y[i]) * u * u * (3 - 2 * u) + u * (1 - u) * ((1 - u) * tangent[i] - u * tangent[i + 1]);
  };
  return { d: last === 0 ? `M0 ${y[0]}H1000` : d, sampleY, top };
}

export default function ActivityRibbon({
  data,
  label,
  unit,
  color = "#b6ff00",
  height = 115,
  strokeWidth = 2.25,
  className = "",
}: {
  data: ActivityPoint[];
  label: string;
  unit: string;
  color?: string;
  height?: number;
  strokeWidth?: number;
  className?: string;
}) {
  const n = data.length;
  const [cursor, setCursor] = useState(Math.max(0, n - 1));
  const selected = clamp(cursor, n);
  const [engaged, setEngaged] = useState(false);
  const graphic = useMemo(() => trace(data), [data]);
  const measure = useMemo(() => data.map((p) => formatear(p.value)).reduce((a, b) => (b.length > a.length ? b : a), ""), [data]);
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const plot = useRef<HTMLDivElement | null>(null);
  const fraction = n > 1 ? selected / (n - 1) : 0.5;
  const progress = useRef(fraction);
  const layoutLabels = useRef<(f: number) => void>(() => {});

  // Las etiquetas de abajo se apagan cuando la elegida les pasa por encima
  useEffect(() => {
    const el = plot.current;
    const stamp = el?.querySelector<HTMLElement>("[data-stamp]");
    if (!el || !stamp) return;
    const ticks = Array.from(el.querySelectorAll<HTMLElement>("[data-tick]"));
    const resize = () => {
      const width = el.clientWidth;
      const half = stamp.offsetWidth / 2;
      const boxes = ticks.map((tick) => {
        const left = Number(tick.dataset.tick) * (width - tick.offsetWidth);
        return { tick, left, right: left + tick.offsetWidth };
      });
      layoutLabels.current = (f) => {
        const x = Math.min(width - 12, Math.max(12, width * f));
        for (const { tick, left, right } of boxes) {
          const gap = Math.max(left - x, x - right) - half;
          tick.style.opacity = String(Math.max(0, Math.min(1, (gap - 4) / 12)));
        }
      };
      layoutLabels.current(progress.current);
    };
    const observer = new ResizeObserver(resize);
    [el, stamp, ...ticks].forEach((t) => observer.observe(t));
    resize();
    return () => {
      observer.disconnect();
      layoutLabels.current = () => {};
    };
  }, [n]);

  useEffect(() => {
    const el = plot.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = progress.current;
    const duration = still ? 0 : Math.min(260, 80 + Math.abs(from - fraction) * 350);
    let frame = 0;
    const start = performance.now();
    function draw(now: number) {
      const t = duration ? Math.max(0, Math.min(1, (now - start) / duration)) : 1;
      const f = fraction + (from - fraction) * (1 - t) ** 3;
      progress.current = f;
      layoutLabels.current(f);
      el?.style.setProperty("--ac-x", `${f * 100}%`);
      el?.style.setProperty("--ac-y", `${graphic.sampleY(f)}%`);
      if (t < 1 && from !== fraction) frame = requestAnimationFrame(draw);
    }
    draw(start);
    return () => cancelAnimationFrame(frame);
  }, [fraction, graphic]);

  const current = data[selected];
  if (!current) return null;
  const choose = (i: number) => setCursor(clamp(i, n));
  const point = (e: PointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    if (b.width) choose(((n - 1) * (e.clientX - b.left)) / b.width);
  };
  const teclas = (e: KeyboardEvent) => {
    const page = Math.max(1, Math.floor(n / 10));
    const map: Record<string, number> = {
      ArrowLeft: selected - 1,
      ArrowDown: selected - 1,
      ArrowUp: selected + 1,
      ArrowRight: selected + 1,
      Home: 0,
      End: n - 1,
      PageUp: selected + page,
      PageDown: selected - page,
    };
    if (Object.hasOwn(map, e.key)) {
      e.preventDefault();
      choose(map[e.key]);
    }
  };
  const value = formatear(current.value);
  const prev = data[selected - 1]?.value;
  const delta = prev > 0 ? ((current.value - prev) / prev) * 100 : null;
  const scale = [graphic.top, graphic.top / 2, 0];
  const labels = [...new Set([0, Math.floor(n / 2), n - 1])];

  return (
    <div
      className={`activity-ribbon ${className}`}
      style={{ ["--ac-ink" as string]: color, ["--ac-x" as string]: `${fraction * 100}%`, ["--ac-y" as string]: `${graphic.sampleY(fraction)}%` }}
    >
      <div className="activity-ribbon__header">
        <span className="activity-ribbon__label">{label}</span>
        {delta !== null && (
          <span className="activity-ribbon__delta" data-up={delta >= 0}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              style={{ transform: delta < 0 ? "scaleY(-1)" : undefined }}
            >
              <path d={delta === 0 ? "M2 8h12" : "M1.5 11.5 6 7l3 3 5.5-6M10 4h4.5v4.5"} />
            </svg>
            {delta > 0 ? "+" : ""}
            {delta.toFixed(1).replace(".", ",")} %
          </span>
        )}
      </div>
      <div className="activity-ribbon__line" aria-hidden>
        <Readout index={selected} text={value} measure={measure} />
        <span className="activity-ribbon__unit">{unit}</span>
      </div>
      <div className="activity-ribbon__chart">
        <div
          role="slider"
          aria-label={label}
          aria-valuetext={`${current.label}, ${value} ${unit}`}
          aria-valuenow={selected}
          aria-valuemin={0}
          aria-valuemax={n - 1}
          tabIndex={0}
          className="activity-ribbon__plot"
          style={{ height }}
          ref={plot}
          data-engaged={engaged}
          onKeyDown={teclas}
          onPointerEnter={(e) => e.pointerType === "mouse" && setEngaged(true)}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse" || e.currentTarget.hasPointerCapture(e.pointerId)) point(e);
          }}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            e.currentTarget.focus({ preventScroll: true });
            setEngaged(true);
            point(e);
          }}
          onPointerLeave={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) setEngaged(false);
          }}
          onLostPointerCapture={(e) => {
            if (e.pointerType !== "mouse" || !e.currentTarget.matches(":hover")) setEngaged(false);
          }}
          onFocus={(e) => e.currentTarget.matches(":focus-visible") && setEngaged(true)}
          onBlur={() => setEngaged(false)}
        >
          {scale.map((v, i) => (
            <span aria-hidden key={v} className="activity-ribbon__guide" style={{ top: `${i * 50}%` }} />
          ))}
          <svg aria-hidden className="activity-ribbon__curve" viewBox="0 0 1000 100" preserveAspectRatio="none" fill="none">
            <defs>
              <linearGradient id={id} x1="0" x2="0" y1="0" y2="100" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--ac-ink)" stopOpacity=".32" />
                <stop offset="1" stopColor="var(--ac-ink)" stopOpacity=".015" />
              </linearGradient>
            </defs>
            <path d={graphic.d} vectorEffect="non-scaling-stroke" stroke="currentColor" opacity=".23" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            <g style={{ clipPath: "inset(-10% calc(100% - var(--ac-x)) -10% -1%)" }}>
              <path d={`${graphic.d}L1000 100H0Z`} fill={`url(#${id})`} />
              <path d={graphic.d} vectorEffect="non-scaling-stroke" stroke="var(--ac-ink)" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </svg>
          <div className="activity-ribbon__hairline" aria-hidden />
          <div className="activity-ribbon__point" aria-hidden />
          {labels.map((i) => {
            const at = n === 1 ? 0.5 : i / (n - 1);
            return (
              <span aria-hidden data-tick={at} className="activity-ribbon__tick" key={i} style={{ left: `${at * 100}%`, transform: `translateX(-${at * 100}%)`, opacity: 0 }}>
                {data[i].label}
              </span>
            );
          })}
          <span data-stamp="" className="activity-ribbon__stamp" aria-hidden>
            {current.label}
          </span>
        </div>
        <div className="activity-ribbon__scale" aria-hidden>
          {scale.map((v) => (
            <span key={v}>{compact.format(v)}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
