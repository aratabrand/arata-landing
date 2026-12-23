import CountUp from "@/components/CountUp";
import { TiltedGridHero } from "@/components/ui/tilted-grid-hero";
import BotonWhatsapp from "./BotonWhatsapp";
import FondoFibras from "./FondoFibras";
import { Button } from "./Button";
import { Container } from "./primitives";
import { DatosClave } from "./Servicio";
import { hero } from "@/content/inicio";
import { esExterno, textosBase, type TextosSitio } from "@/lib/sitio-textos";
import { esWhatsapp } from "@/lib/whatsapp";
import { capturasIntercaladas } from "@/content/proyectos";

// Hero v2 (copy D-038). Debajo del texto, una banda curva con las capturas
// reales de los proyectos pasando (TiltedGridHero, D-064).
// Rendimiento: el <h1> NO se anima (es el LCP); las capturas bajan con prioridad baja.
export default function Hero({ textos = textosBase.portada }: { textos?: TextosSitio["portada"] }) {
  const imagenes = capturasIntercaladas();
  return (
    <section className="relative isolate overflow-hidden pt-28 sm:pt-32">
      <FondoFibras />
      <Container className="relative text-center">
        <h1 className="mx-auto max-w-6xl text-v2-hero text-white">
          {textos.titulo}{textos.tituloSigue && <> <span className="lg:block">{textos.tituloSigue}</span></>}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-v2-lead text-fog [animation-delay:80ms]">
          {textos.subtitulo}
        </p>

        <div className="mt-8 flex animate-fade-up flex-col items-stretch justify-center gap-3 [animation-delay:140ms] sm:flex-row sm:items-center">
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
        <DatosClave items={hero.datos} />
        <p className="mt-3 text-sm text-fog-dim">{hero.badge}</p>
      </Container>

      {/* Banda curva con capturas reales del portafolio */}
      <div className="relative mt-8 sm:mt-10">
        {/* Celular y escritorio con proporción fija → la curva se pinta correcta desde el servidor (D-064).
            Las capturas se pintan como fondo de cada franja: el <h1> sigue siendo el LCP. */}
        <TiltedGridHero
          images={imagenes}
          ratio={0.62}
          aspectRatio={16 / 10}
          tileHeight={72}
          axis={50}
          curve={62}
          gap={5}
          fade={8}
          speed={4.5}
          tileWidth={220}
          className="w-full md:hidden"
        />
        <TiltedGridHero
          images={imagenes}
          ratio={0.33}
          aspectRatio={16 / 10}
          tileHeight={66}
          axis={50}
          curve={62}
          gap={5}
          fade={10}
          speed={4.5}
          tileWidth={500}
          className="hidden w-full md:block"
        />
      </div>

      {/* Pruebas rápidas, debajo de las capturas */}
      <Container className="relative pb-16 sm:pb-24">
        <dl className="mx-auto mt-4 grid max-w-3xl grid-cols-3 gap-x-4 sm:gap-x-10 lg:max-w-5xl">
          {hero.pruebas.map((p) => (
            <div key={p.texto} className="border-t border-white/12 pt-4 sm:pt-5">
              <dt className="sr-only">{p.texto}</dt>
              <dd>
                <CountUp value={p.valor} suffix={p.sufijo} className="block whitespace-nowrap text-v2-h2 text-white" />
                <span className="mt-1.5 block max-w-[15rem] text-sm text-fog sm:text-base">{p.texto}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
