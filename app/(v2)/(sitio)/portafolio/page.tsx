import type { Metadata } from "next";
import { CtaCard } from "@/components/v2/Closing";
import { Container } from "@/components/v2/primitives";
import { TituloPortada } from "@/components/v2/Portada";
import { TarjetaProyecto } from "@/components/v2/PortfolioShowcase";
import PortfolioFilter from "@/components/v2/PortfolioFilter";
import { filtroATipo, portafolioPagina as c, proyectos } from "@/content/proyectos";
import JsonLd from "@/components/JsonLd";
import { paginaV2 } from "@/lib/seo";
import { coleccion, migas } from "@/lib/schema";
import { INICIO } from "@/content/inicio";

// Portafolio — estructura 02-arquitectura.md §3.4, copy 03-copy.md (D-052).
export const metadata: Metadata = paginaV2({
  path: "/portafolio",
  title: c.meta.title,
  description: c.meta.description,
  image: "/og/og-portafolio.png",
});

export default function Portafolio() {
  return (
    <>
      <JsonLd data={[coleccion(proyectos), migas([{ nombre: "Inicio", path: INICIO }, { nombre: "Portafolio", path: "/portafolio" }])]} />
      <section className="overflow-hidden pb-16 pt-28 sm:pb-24 lg:pt-36">
        <Container className="relative">
          <div className="grid gap-6 lg:grid-cols-[1fr_24rem] lg:items-end lg:gap-16">
            <TituloPortada titulo={c.titulo} className="max-w-3xl" />
            <p className="max-w-xl text-v2-lead text-fog">{c.texto}</p>
          </div>
          <div className="mt-14 sm:mt-16">
            <PortfolioFilter
              filtros={c.filtros.map((label) => ({ label, tipo: filtroATipo[label] }))}
              cards={proyectos.map((p, i) => ({
                key: p.slug,
                tipos: p.tipos,
                node: <TarjetaProyecto proyecto={p} nivel="h2" priority={i === 0} />,
              }))}
            />
          </div>
        </Container>
      </section>
      <CtaCard cta={c.cta} />
    </>
  );
}
