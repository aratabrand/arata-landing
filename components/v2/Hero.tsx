import CountUp from "@/components/CountUp";
import { GridBackground } from "@/components/ui/grid-background";
import { TiltedGridHero } from "@/components/ui/tilted-grid-hero";
import BotonWhatsapp from "./BotonWhatsapp";
import { Button } from "./Button";
import { Badge, Container, Glow } from "./primitives";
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
      <Glow className="left-1/2 top-[-18rem] h-[44rem] w-[64rem] -translate-x-1/2" />
      {/* D-145: solo líneas verticales (sin cuadrícula) y haces de luz que bajan por algunas */}
      <GridBackground mascara="radial-gradient(ellipse 75% 70% at 50% 0%, #000 35%, transparent 100%)" />

      <Container className="relative text-center">
        <div className="animate-fade-up">
          <Badge live>{hero.badge}</Badge>
        </div>

        <h1 className="mx-auto mt-6 max-w-6xl font-display text-v2-hero font-extrabold tracking-display text-white">
          {textos.titulo}{textos.tituloSigue && <> <span className="font-acento font-normal italic tracking-normal text-lime lg:block">{textos.tituloSigue}</span></>}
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
      </Container>

      {/* Banda curva con capturas reales del portafolio */}
      <div className="relative mt-8 sm:mt-10">
        <Glow className="left-1/2 top-1/2 h-[26rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 opacity-70" />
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
        {/* D-145: tarjetas más transparentes, sin íconos y más grandes en escritorio */}
        <dl className="mx-auto mt-2 grid max-w-3xl grid-cols-3 gap-2 sm:gap-4 lg:max-w-5xl lg:gap-5">
          {hero.pruebas.map((p) => (
            <div
              key={p.texto}
              className="v2-card !rounded-frame px-3 py-4 sm:px-5 sm:py-5 lg:px-8 lg:py-7"
            >
              <dt className="sr-only">{p.texto}</dt>
              <dd>
                <CountUp
                  value={p.valor}
                  suffix={p.sufijo}
                  className="block font-display text-2xl font-extrabold tracking-heading text-white sm:text-4xl lg:text-5xl"
                />
                <span className="mt-1 block text-[0.72rem] leading-snug text-fog-dim sm:text-sm lg:mt-2 lg:text-base">{p.texto}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
