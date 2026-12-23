import Link from "next/link";
import { VistaDoble } from "./Portada";
import type { Proyecto } from "@/content/proyectos";

// Trabajos en grande (D-220): el sitio real en computador y, al lado, el mismo sitio en el celular, a la misma altura.

export function VistaProyecto({ proyecto: p, priority = false, className }: { proyecto: Proyecto; priority?: boolean; className?: string }) {
  return <VistaDoble pc={p.capturas[0].src} celular={p.movil} alt={p.capturas[0].alt} priority={priority} className={className} />;
}

export function TarjetaProyecto({
  proyecto: p,
  frase,
  enlace = true,
  nivel: Nivel = "h3",
  priority = false,
}: {
  proyecto: Proyecto;
  frase?: string;
  /** false = sin enlace a la ficha (landings de campaña, D-190). */
  enlace?: boolean;
  nivel?: "h2" | "h3";
  priority?: boolean;
}) {
  const cuerpo = (
    <>
      <VistaProyecto proyecto={p} priority={priority} />
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <Nivel className="text-v2-h3 text-white">{p.nombre}</Nivel>
          <p className="mt-1 max-w-xl text-fog">{frase ?? p.frase}</p>
        </div>
        {enlace && <span className="shrink-0 pt-1 text-white underline decoration-white/30 underline-offset-4 transition-colors group-hover:decoration-lime">Ver caso</span>}
      </div>
    </>
  );
  return enlace ? (
    <Link href={`/portafolio/${p.slug}`} className="group block">
      {cuerpo}
    </Link>
  ) : (
    <div className="group">{cuerpo}</div>
  );
}
