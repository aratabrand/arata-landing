import type { Metadata } from "next";
import Link from "next/link";
import { CtaCard } from "@/components/v2/Closing";
import { Container } from "@/components/v2/primitives";
import { DosBotones } from "@/components/v2/Servicio";
import JsonLd from "@/components/JsonLd";
import { guias, guiasPagina as c, revisadaTexto } from "@/content/guias";
import { INICIO } from "@/content/inicio";
import { paginaV2 } from "@/lib/seo";
import { migas } from "@/lib/schema";

// Índice de guías (D-227).
export const metadata: Metadata = paginaV2({ path: "/guias", title: c.meta.title, description: c.meta.description });

export default function Guias() {
  return (
    <>
      <JsonLd data={migas([{ nombre: "Inicio", path: INICIO }, { nombre: "Guías", path: "/guias" }])} />
      <section className="pb-16 pt-28 sm:pb-24 sm:pt-32">
        <Container>
          <h1 className="max-w-3xl text-v2-hero text-white">{c.titulo}</h1>
          <p className="mt-5 max-w-xl text-v2-lead text-fog">{c.texto}</p>
          <ul className="mt-12 grid gap-4 lg:grid-cols-2">
            {guias.map((g) => (
              <li key={g.slug}>
                <Link href={`/guias/${g.slug}`} className="v2-card group flex h-full flex-col p-6 sm:p-8">
                  <h2 className="text-v2-h3 text-white">{g.titulo}</h2>
                  <p className="mt-3 max-w-md flex-1 text-fog">{g.resumen}</p>
                  <span className="mt-8 w-fit font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors group-hover:text-lime">{c.leer}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-fog-dim">{revisadaTexto}.</p>
        </Container>
      </section>
      <CtaCard cta={c.cta} botones={<DosBotones pagina="guias" lugar="cierre" />} />
    </>
  );
}
