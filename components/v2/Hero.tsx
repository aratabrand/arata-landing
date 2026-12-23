import BotonWhatsapp from "./BotonWhatsapp";
import { Button } from "./Button";
import HeroVideo from "./HeroVideo";
import { Container } from "./primitives";
import { hero } from "@/content/inicio";
import { esExterno, textosBase, type TextosSitio } from "@/lib/sitio-textos";
import { esWhatsapp } from "@/lib/whatsapp";

// Portada (D-219): video cinematográfico a pantalla completa con los sitios reales de los clientes
// (render 3D propio, sin gente ni marcas ajenas) y el texto abajo a la izquierda.
// Rendimiento: el póster es una imagen con prioridad alta, distinta para celular; el video llega después.
export default function Hero({ textos = textosBase.portada }: { textos?: TextosSitio["portada"] }) {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-noche pb-10 pt-[46svh] md:min-h-[min(100svh,980px)] md:pt-40 lg:pb-14">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* En celular la imagen sube para que el teléfono quede por encima del título */}
        <div className="absolute inset-0 max-md:-top-[15%] max-md:bottom-[15%]">
        <picture>
          <source media="(max-width: 767px)" srcSet="/video/portada-cel.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/video/portada.webp" alt="" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        </picture>
        <HeroVideo />
        </div>
        {/* Oscurece solo donde va el texto */}
        <div aria-hidden className="v2-velo pointer-events-none absolute inset-0" />
      </div>

      <Container className="relative">
        <h1 className="max-w-4xl font-display text-[clamp(2.35rem,7.2vw,5.5rem)] font-bold leading-[0.98] tracking-display text-white">
          {textos.titulo}
          {textos.tituloSigue && <span className="block text-lime">{textos.tituloSigue}</span>}
        </h1>
        <p className="mt-5 max-w-xl text-v2-lead text-white/85">{textos.subtitulo}</p>
        <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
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
        <ul className="mt-6 flex flex-col gap-x-6 gap-y-1 text-sm text-white/75 sm:flex-row sm:flex-wrap">
          {[...hero.datos, hero.badge].map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
