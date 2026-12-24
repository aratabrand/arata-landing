import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ENLACE_TEXTO, Container } from "./primitives";
import Tabla from "./Tabla";
import Titulo from "./Titulo";
import type { Guia, SeccionGuia } from "@/content/guias";

// Piezas de las guías de precios (D-227): título a la izquierda y contenido a la derecha, como las preguntas frecuentes.

function Enlace({ texto, href }: { texto: string; href: string }) {
  if (href.startsWith("http"))
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={ENLACE_TEXTO}>
        {texto}
      </a>
    );
  return (
    <Link href={href} className={ENLACE_TEXTO}>
      {texto}
    </Link>
  );
}

function Contenido({ titulo, contenido: c }: SeccionGuia) {
  if (c.tipo === "tabla")
    return <Tabla titulo={titulo} primera={c.primera} franja={c.franja} columnas={c.columnas} filas={c.filas} destacada={c.destacada} anchoPrimera={c.anchoPrimera} />;
  if (c.tipo === "lista")
    return (
      <ul className="border-t border-white/8">
        {c.items.map((it) => (
          <li key={it.titulo} className="border-b border-white/8 py-4">
            <p className="text-v2-lead text-white">{it.titulo}</p>
            {it.texto && <p className="mt-1 max-w-xl text-fog">{it.texto}</p>}
          </li>
        ))}
      </ul>
    );
  return (
    <div className="max-w-xl space-y-4 text-v2-lead text-fog">
      {c.parrafos.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

export function Seccion(s: SeccionGuia) {
  const cuerpo = (
    <>
      <Contenido {...s} />
      {s.nota && <p className="mt-4 max-w-2xl text-fog">{s.nota}</p>}
      {s.enlace && (
        <p className="mt-5">
          <Enlace {...s.enlace} />
        </p>
      )}
    </>
  );
  return (
    <section aria-labelledby={s.id} className="py-10 sm:py-14">
      <Container className={s.ancha ? undefined : "grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"}>
        <Titulo id={s.id} texto={s.titulo} />
        <Reveal className={s.ancha ? "mt-8" : undefined}>{cuerpo}</Reveal>
      </Container>
    </section>
  );
}

/** Enlaces al servicio y a la otra guía. */
export function MasGuia({ titulo, items }: { titulo: string; items: Guia["mas"] }) {
  return (
    <section aria-labelledby="mas" className="py-10 sm:py-14">
      <Container>
        <Titulo id="mas" texto={titulo} />
        <ul className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-3">
          {items.map((m) => (
            <li key={m.href} className="border-t border-white/8 pt-5">
              <Link href={m.href} className="group block">
                <span className="text-v2-h3 text-white transition-colors group-hover:text-lime">{m.titulo}</span>
                <span className="mt-2 block text-fog">{m.texto}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
