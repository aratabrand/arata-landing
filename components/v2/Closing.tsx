import Image from "next/image";
import Link from "next/link";
import { Plus } from "./iconos";
import Logo from "@/components/Logo";
import { Button } from "./Button";
import CreditoFoto from "./CreditoFoto";
import { Container, ENLACE_TEXTO } from "./primitives";
import { AbrirPreferenciasCookies } from "@/components/CookieBanner";
import { cookies } from "@/content/cookies";
import { AGENDAR, ctaFinal, faq, footer } from "@/content/inicio";

// Cierre del Inicio: FAQ en dos columnas (captura 02), CTA en tarjeta grande con collage (captura 04) y footer.

type Pregunta = { p: string; r: string; enlace?: { texto: string; href: string } };

/** Preguntas frecuentes con <details>: funciona sin JavaScript. Cada página pasa las suyas. */
export function FaqSection({
  titulo = faq.titulo,
  subtitulo = faq.subtitulo,
  items = faq.items,
}: { titulo?: string; subtitulo?: string; items?: Pregunta[] } = {}) {
  return (
    <section aria-labelledby="faq" className="v2-clara py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 id="faq" className="font-display text-v2-h2 font-bold tracking-heading text-white">
            {titulo}
          </h2>
          {subtitulo && <p className="mt-4 max-w-sm text-fog">{subtitulo}</p>}
        </div>
        <div className="border-t border-white/8">
          {items.map((item) => (
            <details key={item.p} className="v2-faq group border-b border-white/8">
              <summary className="flex min-h-[3.5rem] cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-base font-medium text-white">
                {item.p}
                <Plus aria-hidden className="v2-faq-icon h-5 w-5 shrink-0 text-fog transition-transform duration-200" />
              </summary>
              <p className="pb-5 pr-10 text-fog">
                {item.r}
                {item.enlace && (
                  <>
                    {" "}
                    <Link href={item.enlace.href} className={ENLACE_TEXTO}>
                      {item.enlace.texto}
                    </Link>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

type Cta = { titulo: string; texto: string; boton?: string; nota?: string; href?: string };

/** CTA final (D-219): foto a todo el ancho con el texto encima. */
export function CtaCard({
  cta = ctaFinal,
  antes,
  botones,
}: {
  cta?: Cta;
  antes?: React.ReactNode;
  /** Botones propios en vez del de agendar (páginas de servicio, D-210). */
  botones?: React.ReactNode;
} = {}) {
  return (
    <section aria-labelledby="cta-final" className="relative isolate overflow-hidden bg-noche">
      {/* En celular la foto ocupa solo la parte de arriba y el texto queda debajo */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[55%] md:h-full">
        <Image src="/fotos/cierre.webp" alt="" fill sizes="(min-width: 768px) 100vw, 800px" className="object-cover object-[78%_50%] md:object-[70%_50%]" />
      </div>
      <div aria-hidden className="v2-velo absolute inset-0 -z-10" />
      <Container className="flex min-h-[44rem] flex-col items-start justify-end py-16 sm:min-h-[46rem] sm:py-24">
        {antes}
        <h2 id="cta-final" className="max-w-3xl font-display text-[clamp(2.2rem,5.6vw,4.5rem)] font-bold leading-[1] tracking-display text-white">
          {cta.titulo}
        </h2>
        <p className="mt-5 max-w-xl text-v2-lead text-white/85">{cta.texto}</p>
        <div className="mt-8 w-full sm:w-auto">
          {botones ?? (
            <Button href={cta.href ?? AGENDAR} size="lg">
              {cta.boton}
            </Button>
          )}
        </div>
        {cta.nota && <p className="mt-4 text-sm text-white/75">{cta.nota}</p>}
      </Container>
    </section>
  );
}

export function SiteFooter() {
  const anio = 2026;
  return (
    <footer className="border-t border-white/6 pb-28 pt-16 lg:pb-12">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo surface="dark" className="h-6 w-auto" />
            <p className="mt-4 max-w-xs text-sm text-fog">{footer.frase}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footer.columnas.map((col) => (
              <div key={col.titulo}>
                <p className="text-sm font-semibold text-white">{col.titulo}</p>
                <ul className="mt-3 space-y-0.5 lg:mt-4 lg:space-y-2.5">
                  {col.links.map((l) => {
                    const externo = l.href.startsWith("http");
                    return (
                      <li key={l.label}>
                        {externo ? (
                          <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center text-sm text-fog hover:text-white lg:min-h-0">
                            {l.label}
                          </a>
                        ) : (
                          <Link href={l.href} className="inline-flex min-h-10 items-center text-sm text-fog hover:text-white lg:min-h-0">
                            {l.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-white/6 pt-6 text-xs text-fog-dim sm:flex-row sm:justify-between">
          <p>{footer.cierre}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {/* D-130: volver a elegir las cookies desde cualquier página */}
            <AbrirPreferenciasCookies className="inline-flex min-h-10 items-center underline decoration-white/20 underline-offset-4 transition-colors hover:text-white sm:min-h-0">
              {cookies.footer}
            </AbrirPreferenciasCookies>
            <CreditoFoto />
            <p>© {anio} Arata San</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
