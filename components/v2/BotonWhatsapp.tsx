"use client";

import { Button } from "./Button";
import { MessageCircle } from "./iconos";
import { medir } from "@/lib/medir";
import { COTIZAR, enlaceWhatsapp, type PaginaWhatsapp } from "@/lib/whatsapp";

/** Botón principal de las páginas de servicio (D-210): abre WhatsApp con el mensaje de la página. */
export default function BotonWhatsapp({
  pagina,
  lugar,
  size = "lg",
  className,
  corto,
}: {
  pagina: PaginaWhatsapp;
  /** Dónde está el botón (inicio, precio, cierre, barra): viaja en el evento `clic_whatsapp`. */
  lugar: string;
  size?: "md" | "lg";
  className?: string;
  /** Texto corto para la barra fija del celular. */
  corto?: string;
}) {
  return (
    <Button href={enlaceWhatsapp(pagina)} external size={size} className={className} onClick={() => medir("clic_whatsapp", { pagina, lugar })}>
      <MessageCircle aria-hidden className="h-5 w-5" />
      {corto ?? COTIZAR}
    </Button>
  );
}
