import type { Metadata } from "next";
import { StepsSection } from "@/components/v2/HomeSections";
import { CtaCard, FaqSection } from "@/components/v2/Closing";
import { Comparacion, DosBotones, DosTrabajos, HeroServicio } from "@/components/v2/Servicio";
import Tarjetas from "@/components/v2/Tarjetas";
import { Seccion } from "@/components/v2/Guia";
import { CasesSection, ForWhoSection } from "@/components/v2/ServiceSections";
import JsonLd from "@/components/JsonLd";
import { INICIO } from "@/content/inicio";
import { sistemas as c } from "@/content/sistemas";
import { paginaV2 } from "@/lib/seo";
import { migas, preguntas, servicio } from "@/lib/schema";

// Sistemas a la medida (D-211): sale de /catalogos-y-sistemas. Copy aprobado (D-214 y D-234, 10-estructura-y-textos.md §3D y §3K).
const PATH = "/sistemas-a-medida";

export const metadata: Metadata = paginaV2({
  path: PATH,
  title: c.meta.title,
  description: c.meta.description,
  image: "/og/og-sistemas-a-medida.png",
  imageAlt: `${c.hero.titulo} ${c.hero.tituloSigue}`,
});

export default function SistemasAMedida() {
  return (
    <>
      <JsonLd
        data={[
          servicio({ nombre: "Tu Negocio en Orden", tipo: "Desarrollo de aplicaciones y sistemas a la medida", descripcion: c.meta.description, path: PATH }),
          preguntas(c.faq.items),
          migas([{ nombre: "Inicio", path: INICIO }, { nombre: "Aplicaciones a la medida", path: PATH }]),
        ]}
      />
      <HeroServicio {...c.hero} pagina="sistemas" tipo="sistema">
        <DosTrabajos slugs={c.hero.casos} />
      </HeroServicio>
      <ForWhoSection {...c.paraQuien} />
      <Tarjetas id="opciones" servicio="sistemas" {...c.opciones} />
      <Comparacion {...c.comparacion} />
      <CasesSection {...c.casos} />
      <Seccion {...c.navegador} />
      <StepsSection id="proceso" {...c.proceso} />
      <Seccion {...c.propuesta} />
      <FaqSection titulo={c.faq.titulo} subtitulo="" items={c.faq.items} />
      <CtaCard cta={c.cta} botones={<DosBotones pagina="sistemas" tipo="sistema" lugar="cierre" />} />
    </>
  );
}
