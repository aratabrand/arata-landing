import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaCard, FaqSection } from "@/components/v2/Closing";
import { MasGuia, Seccion } from "@/components/v2/Guia";
import { Container } from "@/components/v2/primitives";
import { DosBotones } from "@/components/v2/Servicio";
import JsonLd from "@/components/JsonLd";
import { autorGuias, guias, revisadaTexto } from "@/content/guias";
import { INICIO } from "@/content/inicio";
import { paginaV2 } from "@/lib/seo";
import { articulo, migas, preguntas } from "@/lib/schema";

// Guías (D-216, D-227, D-233). Copy: docs/blueprint/10-estructura-y-textos.md §3F, §3G y §3J, en content/guias.ts.
export const dynamicParams = false;
export const generateStaticParams = () => guias.map((g) => ({ slug: g.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = guias.find((x) => x.slug === slug);
  if (!g) return {};
  return paginaV2({ path: `/guias/${g.slug}`, title: g.meta.title, description: g.meta.description, image: g.imagen, imageAlt: g.titulo });
}

export default async function PaginaGuia({ params }: Props) {
  const { slug } = await params;
  const g = guias.find((x) => x.slug === slug);
  if (!g) notFound();
  const path = `/guias/${g.slug}`;
  return (
    <>
      <JsonLd
        data={[
          articulo({ titulo: g.titulo, descripcion: g.meta.description, path, imagen: g.imagen, autor: autorGuias.nombre, cargo: autorGuias.cargo, publicada: g.publicada, revisada: g.revisada }),
          preguntas(g.faq),
          migas([{ nombre: "Inicio", path: INICIO }, { nombre: "Guías", path: "/guias" }, { nombre: g.titulo, path }]),
        ]}
      />
      <section className="pb-10 pt-28 sm:pb-14 sm:pt-32">
        <Container>
          <h1 className="max-w-4xl text-v2-hero text-white">{g.titulo}</h1>
          <p className="mt-6 max-w-2xl text-v2-lead text-white">{g.respuesta}</p>
          <p className="mt-6 text-sm text-fog-dim">
            Escrita por {autorGuias.nombre}, de Arata San. {g.revisadaTexto ?? revisadaTexto}.
          </p>
        </Container>
      </section>
      {g.secciones.map((s) => (
        <Seccion key={s.id} {...s} />
      ))}
      <FaqSection titulo="Preguntas frecuentes" subtitulo="" items={g.faq} />
      <MasGuia titulo={g.masTitulo} items={g.mas} />
      <div className="pt-10">
        <CtaCard cta={g.cta} botones={<DosBotones pagina="guias" tipo={g.tipo} lugar="cierre" />} />
      </div>
    </>
  );
}
