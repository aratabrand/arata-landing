import { ArrowRight } from "./iconos";
import type { EventoHistorial } from "@/lib/panel/historial";
import { cn } from "@/lib/utils";

// Lista del historial (D-119): quién hizo qué y cuándo, con lo que cambió (antes → después).

export function cuando(iso: string) {
  return new Date(iso).toLocaleString("es-CO", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "America/Bogota" });
}

export default function Historial({ eventos, vacio = "Todavía no hay cambios registrados.", compacto = false, nuevos }: { eventos: EventoHistorial[]; vacio?: string; compacto?: boolean; nuevos?: Set<number> }) {
  if (!eventos.length) return <p className="text-sm text-fog-dim">{vacio}</p>;
  return (
    <ol className="divide-y divide-white/6">
      {eventos.map((e) => {
        return (
          <li key={e.id} className="py-3 first:pt-0 last:pb-0">
            <div className="min-w-0 flex-1">
              <p className="text-sm text-white">
                {nuevos?.has(e.id) && <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-lime align-middle" aria-label="Nuevo" />}
                <strong className="font-medium">{e.quien}</strong> · {e.titulo}
              </p>
              <p className="text-xs text-fog-dim">
                <time dateTime={e.creado}>{cuando(e.creado)}</time>
              </p>
              {!compacto && e.cambios.length > 0 && (
                <ul className="mt-1.5 space-y-0.5 pn-interno px-2.5 py-1.5 text-xs">
                  {e.cambios.map((c, i) => (
                    <li key={i} className="flex flex-wrap items-center gap-x-1.5 text-fog">
                      <span className="text-fog-dim">{c.campo}:</span>
                      {c.antes && <span className={cn(c.despues ? "line-through decoration-white/30" : "")}>{c.antes}</span>}
                      {c.antes && c.despues && <ArrowRight aria-label="cambió a" className="h-3 w-3 text-fog-dim" />}
                      {c.despues && <span className="text-white">{c.despues}</span>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
