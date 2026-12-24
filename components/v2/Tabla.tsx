import { cn } from "@/lib/utils";
import { ENLACE_TEXTO } from "./primitives";

export type FilaTabla = { que: string; valores: string[]; /** Fuente oficial del dato (guías). */ href?: string };

/** Tabla del sistema (.v2-tabla): marco gris y cuerpo negro. En celular cada fila se abre en bloque, con el nombre de la columna al lado del dato. */
export default function Tabla({
  titulo,
  primera,
  franja,
  columnas,
  filas,
  destacada = true,
  anchoPrimera = "w-[22%]",
}: {
  /** Para lectores de pantalla. */
  titulo: string;
  /** Encabezado de la primera columna. */
  primera: string;
  franja: [string, string];
  columnas: string[];
  filas: FilaTabla[];
  /** La última columna es la nuestra: apenas más clara y con el texto en blanco (D-223). */
  destacada?: boolean;
  anchoPrimera?: string;
}) {
  const nuestra = destacada ? columnas.length - 1 : -1;
  return (
    <div className="v2-tabla">
      <p className="v2-tabla-franja" aria-hidden>
        <span>{franja[0]}</span>
        <span>{franja[1]}</span>
      </p>
      <div className="v2-tabla-cuerpo">
        <table className="block w-full text-left sm:table sm:table-fixed">
          <caption className="sr-only">{titulo}</caption>
          <thead className="sr-only sm:not-sr-only sm:table-header-group">
            <tr className="text-sm text-fog">
              <th scope="col" className={cn("px-5 py-4 font-medium", anchoPrimera)}>
                {primera}
              </th>
              {columnas.map((c, i) => (
                <th key={c} scope="col" className={cn("px-5 py-4 font-medium", i === nuestra && "w-[30%] bg-white/[0.045] text-white")}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="block sm:table-row-group">
            {filas.map((f) => (
              <tr key={f.que} className="block border-t border-white/8 px-4 py-5 first:border-t-0 sm:table-row sm:p-0 sm:first:border-t">
                <th scope="row" className="block pb-2.5 font-medium text-white sm:table-cell sm:px-5 sm:py-5 sm:align-top">
                  {f.href ? (
                    <a href={f.href} target="_blank" rel="noopener noreferrer" className={ENLACE_TEXTO}>
                      {f.que}
                    </a>
                  ) : (
                    f.que
                  )}
                </th>
                {f.valores.map((v, i) => (
                  <td
                    key={i}
                    className={cn(
                      "grid grid-cols-[9.4rem_1fr] items-baseline gap-2 py-1.5 text-fog sm:table-cell sm:px-5 sm:py-5 sm:align-top",
                      i === nuestra && "-mx-2 mt-2 rounded-[10px] bg-white/[0.045] px-2 py-2.5 text-white sm:rounded-none sm:px-5"
                    )}
                  >
                    <span aria-hidden className={cn("whitespace-nowrap text-sm sm:hidden", i !== nuestra && "text-fog-dim")}>
                      {columnas[i]}
                    </span>
                    <span>{v}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
