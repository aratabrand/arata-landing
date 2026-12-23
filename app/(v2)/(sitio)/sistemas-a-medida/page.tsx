import type { Metadata } from "next";
import { StepsSection } from "@/components/v2/HomeSections";
import { CtaCard, FaqSection } from "@/components/v2/Closing";
import { DosBotones, HeroServicio, ListaPuntos } from "@/components/v2/Servicio";
import { CasesSection } from "@/components/v2/ServiceSections";
import { VistaSistema } from "@/components/v2/Portada";
import JsonLd from "@/components/JsonLd";
import { portadas } from "@/content/fotos";
import { INICIO } from "@/content/inicio";
import { sistemas as c } from "@/content/sistemas";
import { paginaV2 } from "@/lib/seo";
import { migas, preguntas, servicio } from "@/lib/schema";

// Sistemas a la medida (D-211): sale de /catalogos-y-sistemas. Copy aprobado (D-214, 10-estructura-y-textos.md §3D).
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
          servicio({ nombre: "Tu Negocio en Orden", tipo: "Sistemas a la medida para negocios", descripcion: c.meta.description, path: PATH }),
          preguntas(c.faq.items),
          migas([{ nombre: "Inicio", path: INICIO }, { nombre: "Sistemas a la medida", path: PATH }]),
        ]}
      />
      <HeroServicio {...c.hero} pagina="sistemas" tipo="sistema" forma="lado" vista={<VistaSistema {...portadas.sistemas} />} />
      <ListaPuntos {...c.opciones} />
      <CasesSection {...c.casos} />
      <StepsSection id="proceso" {...c.proceso} />
      <FaqSection titulo={c.faq.titulo} subtitulo="" items={c.faq.items} />
      <CtaCard cta={c.cta} botones={<DosBotones pagina="sistemas" tipo="sistema" lugar="cierre" />} />
    </>
  );
}
