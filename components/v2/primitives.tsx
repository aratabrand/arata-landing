import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Piezas pequeñas del sistema v2 (04-sistema-de-diseno.md §5).

/** Contenedor: máx. 1200 px, márgenes laterales mobile-first (16 px en 360 px). */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-v2 px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

/** Dato corto en texto, sin píldora ni punto que titila (D-219). */
export function Badge({ children, className }: { children: ReactNode; live?: boolean; className?: string }) {
  return <span className={cn("inline-block text-sm font-medium text-fog", className)}>{children}</span>;
}

/** Etiqueta encima de un título: texto normal, sin píldora ni mayúsculas (D-219). */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-sm font-medium text-fog sm:text-base", className)}>{children}</p>;
}

/** D-219: los títulos van de una sola manera (la palabra final en cursiva lima se retiró: era la marca más
 *  repetida del sitio). Se conserva la pieza para no tocar cada título; el lima queda para la portada. */
export function Acento({ texto }: { texto: ReactNode }) {
  return <>{texto}</>;
}

/** Encabezado de sección: título grande a la izquierda + subtítulo + acción a la derecha (ref. captura 01). */
/** Enlace dentro de un párrafo. */
export const ENLACE_TEXTO = "font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-lime";

export function SectionHeader({
  title,
  subtitle,
  action,
  id,
  className,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-2xl">
        <h2 id={id} className="font-display text-v2-h2 font-bold tracking-heading text-white">
          <Acento texto={title} />
        </h2>
        {subtitle && <p className="mt-3 max-w-xl text-v2-lead text-fog">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
