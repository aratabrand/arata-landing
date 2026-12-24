import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ENLACE_TEXTO, Container } from "./primitives";
import Tabla from "./Tabla";
import Titulo from "./Titulo";
import type { Guia, SeccionGuia } from "@/content/guias";
import { fotosEnlaces } from "@/content/tarjetas";

// Piezas de las guías (D-227): título a la izquierda y contenido a la derecha, como las preguntas frecuentes.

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

/** «Sigue por aquí»: la foto de lo que se recomienda y encima un panel de vidrio con el título en lima (D-237). */
export function MasGuia({ titulo, items }: { titulo: string; items: Guia["mas"] }) {
  return (
    <section aria-labelledby="mas" className="py-10 sm:py-14">
      <Container>
        <Titulo id="mas" texto={titulo} />
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {items.map((m, i) => {
            const foto = fotosEnlaces[m.href];
            return (
              <Reveal as="li" key={m.href} delay={i * 70}>
                <Link
                  href={m.href}
                  className="group relative isolate flex h-[21rem] items-end overflow-hidden rounded-foto border border-white/10 bg-surface-1 p-3 transition-colors hover:border-white/20 md:h-[25rem]"
                >
                  {foto && (
                    <Image
                      src={foto.src}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 370px, 92vw"
                      className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                      style={{ objectPosition: foto.foco }}
                    />
                  )}
                  <span className="v2-vidrio block w-full bg-[rgba(12,12,16,0.64)] rounded-[16px] p-5 md:min-h-[9.5rem]">
                    <span className="block text-pretty text-v2-h3 text-lime">{m.titulo}</span>
                    <span className="mt-2 block text-white/85">{m.texto}</span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
