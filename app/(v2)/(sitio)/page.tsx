import type { Metadata } from "next";
import Hero, { Cifras } from "@/components/v2/Hero";
import Equipo from "@/components/v2/Equipo";
import { ProblemSection, ProofStrip, ServicesSection, StepsSection } from "@/components/v2/HomeSections";
import PortfolioShowcase from "@/components/v2/PortfolioShowcase";
import CasosExito from "@/components/v2/CasosExito";
import PricingSection from "@/components/v2/Pricing";
import { CtaCard, FaqSection } from "@/components/v2/Closing";
import { DosBotones, PuntosConFoto } from "@/components/v2/Servicio";
import { AuditoriaGratis } from "@/components/v2/ServiceSections";
import JsonLd from "@/components/JsonLd";
import { paginaV2 } from "@/lib/seo";
import { preguntas } from "@/lib/schema";
import { faq, INICIO, nosotros } from "@/content/inicio";
import { equipo } from "@/content/equipo";
import { escenasNosotros } from "@/content/escenas";
import { textosSitio } from "@/lib/sitio-textos";

// Inicio. Estructura y copy (D-221): docs/blueprint/10-estructura-y-textos.md §3H, en content/inicio.ts. Es el Inicio desde el lanzamiento (D-091).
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
      <Cifras />
      <ProofStrip />
      <ProblemSection />
      <ServicesSection />
      <PortfolioShowcase />
      <CasosExito sinTitulo />
      <PuntosConFoto id="nosotros" {...nosotros} escenas={escenasNosotros} />
      <Equipo {...equipo} />
      <PricingSection />
      <AuditoriaGratis />
      <StepsSection />
      <FaqSection />
      <CtaCard botones={<DosBotones pagina="inicio" lugar="cierre" />} />
    </>
  );
}
