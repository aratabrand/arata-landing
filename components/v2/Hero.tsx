import CountUp from "@/components/CountUp";
import BotonWhatsapp from "./BotonWhatsapp";
import { Button } from "./Button";
import DatosPortada from "./DatosPortada";
import FondoPortada from "./FondoPortada";
import { Container } from "./primitives";
import { hero } from "@/content/inicio";
import { esExterno, textosBase, type TextosSitio } from "@/lib/sitio-textos";
import { esWhatsapp } from "@/lib/whatsapp";

// Portada del Inicio (D-223, distribución de la referencia Dot Studio): título centrado arriba, el fondo animado en el
// centro y, abajo, el párrafo a la izquierda y los botones con la tarjeta de datos a la derecha. Sin fotos.
// Rendimiento: el <h1> NO se anima (es el LCP); el fondo se pide después de cargar.
export default function Hero({ textos = textosBase.portada }: { textos?: TextosSitio["portada"] }) {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-clip pb-8 pt-28 sm:pb-10 sm:pt-32 lg:max-h-[68rem]">
      <FondoPortada />
      <Container className="relative flex flex-1 flex-col">
        <h1 className="mx-auto max-w-6xl text-center text-v2-hero text-white">
          {textos.titulo}{textos.tituloSigue && <> <span className="lg:block">{textos.tituloSigue}</span></>}
        </h1>

        <div className="mt-auto grid gap-7 pt-16 lg:grid-cols-[1fr_27rem] lg:items-end lg:gap-16">
          <p className="max-w-md animate-fade-up text-v2-lead text-white/85 [animation-delay:80ms]">{textos.subtitulo}</p>
          <div className="animate-fade-up [animation-delay:140ms]">
            <div className="flex flex-col gap-3 sm:flex-row">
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
            <DatosPortada items={hero.datos} className="mt-4" />
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Cifras de lo que cumplimos con todos (D-222), justo debajo de la portada. */
export function Cifras() {
  return (
    <section aria-label="Lo que cumplimos" className="py-14 sm:py-20">
      <Container>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-10 lg:grid-cols-4">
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
