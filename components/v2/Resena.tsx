import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ENLACE_TEXTO, Container } from "./primitives";
import Titulo from "./Titulo";
import type { Resena as TipoResena } from "@/content/proyectos";

/** Reseña real de un cliente, con su permiso y sus palabras exactas (D-235). Sin marcarla en los datos estructurados. */
export default function Resena({ titulo, resena, parrafos = resena.parrafos, enlace }: { titulo: string; resena: TipoResena; parrafos?: string[]; enlace?: { texto: string; href: string } }) {
  return (
    <section aria-labelledby="resena" className="py-10 sm:py-14">
      <Container className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Titulo id="resena" texto={titulo} />
        <Reveal>
          <figure className="border-t border-white/8 pt-6">
            <blockquote className="max-w-2xl space-y-4 text-v2-lead text-white">
              {parrafos.map((p, i) => (
                <p key={p}>
                  {i === 0 && "«"}
                  {p}
                  {i === parrafos.length - 1 && "»"}
                </p>
              ))}
            </blockquote>
            <figcaption className="mt-6">
              <span className="block font-medium text-white">{resena.nombre}</span>
              <span className="block text-fog">{resena.origen}</span>
            </figcaption>
          </figure>
          {enlace && (
            <p className="mt-5">
              <Link href={enlace.href} className={ENLACE_TEXTO}>
                {enlace.texto}
              </Link>
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
