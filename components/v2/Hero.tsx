import Image from "next/image";
import Link from "next/link";
import BotonWhatsapp from "./BotonWhatsapp";
import { Button } from "./Button";
import { Portada } from "./Portada";
import { hero, portafolio } from "@/content/inicio";
import { proyectos, type Proyecto } from "@/content/proyectos";
import { esExterno, textosBase, type TextosSitio } from "@/lib/sitio-textos";
import { esWhatsapp } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

// Portada del Inicio (D-220): el texto y, de una vez, los tres trabajos. Antes los trabajos iban en otra
// sección más abajo y la portada llevaba una imagen de ambiente.

function Trabajo({ p, className, alto, sizes }: { p: Proyecto; className?: string; alto: string; sizes: string }) {
  return (
    <li className={className}>
      <Link href={`/portafolio/${p.slug}`} className="group block">
        <div className={cn("relative overflow-hidden rounded-foto border border-white/10 bg-surface-2 transition-colors duration-300 group-hover:border-white/30", alto)}>
          {/* En celular se ve la versión de celular del sitio: la de computador quedaba ilegible */}
          <Image src={p.capturas[0].src} alt={p.capturas[0].alt} fill sizes={sizes} className={cn("object-cover object-left-top", p.movil && "max-sm:hidden")} />
          {p.movil && <Image src={p.movil} alt={`${p.nombre} en el celular`} fill sizes="92vw" className="object-cover object-top sm:hidden" />}
        </div>
        <h3 className="mt-4 text-base text-white">{p.nombre}</h3>
        <p className="text-fog">{p.frase}</p>
      </Link>
    </li>
  );
}

export default function Hero({ textos = textosBase.portada }: { textos?: TextosSitio["portada"] }) {
  const [a, b, c] = portafolio.orden.flatMap((slug) => proyectos.filter((p) => p.slug === slug));
  return (
    <Portada
      forma="abajo"
      titulo={textos.titulo}
      sigue={textos.tituloSigue}
      texto={textos.subtitulo}
      datos={[...hero.datos, hero.badge]}
      botones={
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          {esWhatsapp(textos.principal.enlace) ? (
            <BotonWhatsapp pagina="inicio" lugar="inicio" enlace={textos.principal.enlace} corto={textos.principal.texto} />
          ) : (
            <Button href={textos.principal.enlace} external={esExterno(textos.principal.enlace)} size="lg">
              {textos.principal.texto}
            </Button>
          )}
          <Button href={textos.secundario.enlace} external={esExterno(textos.secundario.enlace)} size="lg" variant="secondary">
            {textos.secundario.texto}
          </Button>
        </div>
      }
      vista={
        <div id="trabajos" className="scroll-mt-24">
          <h2 className="sr-only">{portafolio.titulo}</h2>
          <ul className="grid gap-x-4 gap-y-12 sm:gap-x-5 lg:grid-cols-12">
            {a && <Trabajo p={a} className="lg:col-span-7" alto="aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto lg:h-[27rem]" sizes="(min-width: 1024px) 660px, 92vw" />}
            {b && <Trabajo p={b} className="lg:col-span-5" alto="aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto lg:h-[27rem]" sizes="(min-width: 1024px) 700px, 92vw" />}
            {c && <Trabajo p={c} className="lg:col-span-12" alto="aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/8]" sizes="(min-width: 1200px) 1136px, 92vw" />}
          </ul>
          <Button href="/portafolio" variant="secondary" size="lg" className="mt-12 max-sm:w-full">
            {portafolio.boton}
          </Button>
        </div>
      }
    />
  );
}
