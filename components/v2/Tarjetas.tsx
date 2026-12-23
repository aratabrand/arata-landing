import Image from "next/image";
import Carrusel from "./Carrusel";
import { Check } from "./iconos";
import { QR_TIENDA } from "@/content/qr-tienda";
import { notaTarjetas, tarjetas, type Pieza, type Visual } from "@/content/tarjetas";
import { cn } from "@/lib/utils";

// «Lo que incluye» en tarjetas con foto (D-221, referencia Morse): la imagen llena la tarjeta, encima flota una
// pieza translúcida de la aplicación y abajo van el título y el texto. Reemplaza el bento de dibujos animados
// en las páginas de servicio (la landing /lp/catalogos lo conserva). Componente de servidor: el texto va en el HTML.

const vidrio = "v2-vidrio rounded-[14px] text-sm text-white";

function PiezaVista({ p }: { p: Pieza }) {
  switch (p.tipo) {
    case "lista":
      return (
        <div className={cn(vidrio, "w-full max-w-[17rem] p-4")}>
          <p className="flex items-baseline justify-between gap-3 font-medium">
            {p.titulo}
            {p.estado && <span className="text-xs font-normal text-white/65">{p.estado}</span>}
          </p>
          <ul className="mt-2.5 border-t border-white/14">
            {p.filas.map(([a, b]) => (
              <li key={a} className="flex justify-between gap-3 border-b border-white/8 py-1.5 last:border-b-0 last:pb-0">
                <span>{a}</span>
                {b && <span className="shrink-0 tabular-nums text-white/70">{b}</span>}
              </li>
            ))}
          </ul>
          {p.pie && <p className="mt-2.5 border-t border-white/14 pt-2.5 text-white/70">{p.pie}</p>}
        </div>
      );
    case "chat":
      return (
        <div className="flex w-full flex-col gap-2 text-sm">
          {p.mensajes.map((m) => (
            <p key={m.texto} className={cn("max-w-[85%] rounded-[16px] px-3.5 py-2", m.mio ? "self-end bg-lime text-ink" : "v2-vidrio self-start text-white")}>
              {m.texto}
            </p>
          ))}
        </div>
      );
    case "etapas":
      return (
        <div className={cn(vidrio, "w-fit min-w-[11.5rem] p-4")}>
          <p className="font-medium">{p.titulo}</p>
          <ul className="mt-2.5 space-y-2 border-t border-white/14 pt-2.5">
            {p.etapas.map((e, i) => (
              <li key={e} className={cn("flex items-center gap-2.5", i > p.actual && "text-white/55")}>
                <span className={cn("grid h-4 w-4 place-items-center rounded-full", i <= p.actual ? "bg-lime text-ink" : "border border-white/30")}>
                  {i <= p.actual && <Check className="h-3 w-3" />}
                </span>
                {e}
              </li>
            ))}
          </ul>
        </div>
      );
    case "url":
      return <p className={cn(vidrio, "w-fit rounded-full px-4 py-2")}>{p.url}</p>;
    case "cifra":
      return (
        <p className="text-white">
          <span className="block text-v2-hero text-lime">{p.cifra}</span>
          <span className="text-sm text-white/75">{p.texto}</span>
        </p>
      );
    case "google":
      return (
        <div className={cn(vidrio, "w-full max-w-[18rem] p-4")}>
          <p className="text-xs text-white/65">{p.url}</p>
          <p className="mt-1 text-base font-medium">{p.titulo}</p>
          <p className="mt-0.5 text-white/75">{p.texto}</p>
        </div>
      );
    case "qr":
      return (
        <div className={cn(vidrio, "flex w-fit max-w-[16rem] items-center gap-3.5 p-3")}>
          <svg viewBox={`-2 -2 ${QR_TIENDA.lado + 4} ${QR_TIENDA.lado + 4}`} role="img" aria-label="Código QR de aratasan.com/tienda-virtual" shapeRendering="crispEdges" className="h-24 w-24 shrink-0 rounded-[8px] bg-paper">
            <path d={QR_TIENDA.d} fill="#03010B" />
          </svg>
          <p>{p.texto}</p>
        </div>
      );
    case "campos":
      return (
        <div className={cn(vidrio, "w-full max-w-[17rem] p-4")}>
          <dl className="space-y-2.5">
            {p.campos.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs text-white/65">{k}</dt>
                <dd className="mt-1 rounded-[8px] border border-white/16 px-3 py-1.5">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 rounded-full bg-lime py-1.5 text-center font-medium text-ink">{p.boton}</p>
        </div>
      );
  }
}

function Tarjeta({ titulo, texto, v }: { titulo: string; texto: string; v: Visual }) {
  return (
    <li
      data-tarjeta
      className={cn(
        "v2-pasa relative isolate flex h-[23rem] shrink-0 flex-col justify-between overflow-hidden rounded-foto border border-white/10 bg-surface-1 sm:h-[25rem]",
        v.ancha ? "w-[21rem] sm:w-[30rem]" : "w-[17rem] sm:w-[20rem]"
      )}
    >
      <Image
        src={v.src}
        alt={v.alt ?? ""}
        fill
        sizes={v.ancha ? "(min-width: 640px) 480px, 336px" : "(min-width: 640px) 320px, 276px"}
        draggable={false}
        className="-z-10 object-cover"
        style={{ objectPosition: v.foco }}
      />
      <span aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-noche via-noche/80 to-transparent" />
      <div className="p-4">{v.pieza && <PiezaVista p={v.pieza} />}</div>
      <div className="p-5">
        <h3 className="text-v2-h3 text-white">{titulo}</h3>
        <p className="mt-1.5 max-w-sm text-fog">{texto}</p>
      </div>
    </li>
  );
}

export default function Tarjetas({
  id = "incluye",
  titulo,
  texto,
  servicio,
  items,
}: {
  id?: string;
  titulo: string;
  texto?: string;
  servicio: keyof typeof tarjetas;
  items: { icono: string; titulo: string; texto: string }[];
}) {
  const mitad = Math.ceil(items.length / 2);
  const fila = (parte: typeof items) =>
    parte.map((it) => <Tarjeta key={it.titulo} titulo={it.titulo} texto={it.texto} v={tarjetas[servicio][it.icono]} />);
  return <Carrusel id={id} titulo={titulo} texto={texto} nota={notaTarjetas} filas={[fila(items.slice(0, mitad)), fila(items.slice(mitad))]} />;
}
