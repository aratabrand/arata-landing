"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import BotonWhatsapp from "./BotonWhatsapp";
import { Button } from "./Button";
import { AGENDAR, botonesInicio } from "@/content/inicio";
import type { Boton } from "@/lib/sitio-textos";
import { esWhatsapp, PAGINA_POR_RUTA } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

// Barra fija en celular (02-arquitectura.md §1): aparece al bajar del hero.
// Se anima solo con transform/opacity. Oculta en escritorio y en /agendar (allí ya está la acción).
export default function StickyBookBar({ cta = botonesInicio.menu }: { cta?: Boton }) {
  const [show, setShow] = useState(false);
  const ruta = usePathname() ?? "";
  const enAgendar = ruta.startsWith("/agendar");
  // D-210: WhatsApp primero y agendar al lado, en todas las páginas (salvo que el panel publique otro botón)
  const servicio = PAGINA_POR_RUTA[ruta] ?? (esWhatsapp(cta.enlace) ? { pagina: "inicio" as const, tipo: undefined } : undefined);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (enAgendar) return null;
  return (
    <div
      aria-hidden={!show}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-white/8 bg-noche/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl transition-[transform,opacity,visibility] duration-300 lg:hidden",
        show ? "visible translate-y-0 opacity-100" : "invisible pointer-events-none translate-y-full opacity-0"
      )}
    >
      {servicio ? (
        <div className="grid grid-cols-[1.25fr_1fr] gap-2">
          <BotonWhatsapp pagina={servicio.pagina} lugar="barra" corto="Cotizar" className="px-3" />
          <Button href={servicio.tipo ? `${AGENDAR}?tipo=${servicio.tipo}` : AGENDAR} size="lg" variant="secondary" className="px-3">
            Agendar
          </Button>
        </div>
      ) : (
        <Button href={cta.enlace} external={/^https:\/\//i.test(cta.enlace)} size="lg" className="w-full">
          {cta.texto}
        </Button>
      )}
    </div>
  );
}
