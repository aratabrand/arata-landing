import type { Metadata } from "next";
import Hero from "@/components/v2/Hero";
import { ProblemSection, ProofStrip, ServicesSection, StepsSection } from "@/components/v2/HomeSections";
import PortfolioShowcase from "@/components/v2/PortfolioShowcase";
import CasosExito from "@/components/v2/CasosExito";
import PricingSection from "@/components/v2/Pricing";
import { CtaCard, FaqSection } from "@/components/v2/Closing";
import { DosBotones } from "@/components/v2/Servicio";
import Equipo from "@/components/v2/Equipo";
import { Foto } from "@/components/v2/Foto";
import { Container } from "@/components/v2/primitives";
import Vitrina from "@/components/v2/Vitrina";
import JsonLd from "@/components/JsonLd";
import { paginaV2 } from "@/lib/seo";
import { preguntas } from "@/lib/schema";
import { faq, INICIO, nosotros } from "@/content/inicio";
import { equipo, equipoVisible } from "@/content/equipo";
import { fotos } from "@/content/fotos";
import { textosSitio } from "@/lib/sitio-textos";

// Inicio. Estructura y copy (D-212): docs/blueprint/10-estructura-y-textos.md §3C, en content/inicio.ts. Es el Inicio desde el lanzamiento (D-091).
// Título/descripción de Google y textos de la portada: editables desde el panel (D-117).
export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await textosSitio();
  return paginaV2({ path: INICIO, title: seo.titulo, description: seo.descripcion });
}

export default async function InicioV2() {
  const { portada } = await textosSitio();
  return (
    <>
      <JsonLd data={preguntas(faq.items)} />
      <Hero textos={portada} />
      <ProofStrip />
      <ProblemSection />
      <ServicesSection />
      <PortfolioShowcase />
      <CasosExito sinTitulo />
      <section aria-labelledby="nosotros" className="v2-clara py-20 sm:py-28">
        <Container>
          <h2 id="nosotros" className="mb-10 max-w-2xl font-display text-v2-h2 font-bold tracking-heading text-white sm:mb-14">
            {nosotros.titulo}
          </h2>
          <Vitrina items={nosotros.items} fotos={fotos.nosotros.map((f) => <Foto key={f.src} foto={f} />)} />
        </Container>
      </section>
      {equipoVisible() && <Equipo {...equipo} />}
      <PricingSection />
      <StepsSection />
      <FaqSection />
      <CtaCard botones={<DosBotones pagina="inicio" lugar="cierre" />} />
    </>
  );
}
