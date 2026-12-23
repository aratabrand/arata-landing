import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Titulo from "./Titulo";

// Piezas pequeñas del sistema v2 (04-sistema-de-diseno.md §5).

/** Contenedor: máx. 1200 px, márgenes laterales mobile-first (16 px en 360 px). */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-v2 px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

/**
 * Primer párrafo de una página: el nombre del servicio en blanco y la explicación en gris (D-220).
 * Reemplaza la etiqueta en píldora que iba encima del título: el texto se lee y Google lo sigue encontrando.
 */
export function Entrada({ etiqueta, texto, className }: { etiqueta?: string; texto: string; className?: string }) {
  return (
    <p className={cn("max-w-xl text-v2-lead text-fog", className)}>
      {etiqueta && <span className="text-white">{etiqueta}. </span>}
      {texto}
    </p>
  );
}

/** Encabezado de sección: título grande a la izquierda + subtítulo + acción a la derecha (ref. captura 01). */
/** Enlace dentro de un párrafo. */
export const ENLACE_TEXTO = "font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-lime";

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
        {typeof title === "string" ? (
          <Titulo id={id} texto={title} />
        ) : (
          <h2 id={id} className="text-v2-h2 text-white">
            {title}
          </h2>
        )}
        {subtitle && <p className="mt-3 max-w-xl text-v2-lead text-fog">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
