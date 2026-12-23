import type { Metadata } from "next";
import { StepsSection } from "@/components/v2/HomeSections";
import { CtaCard, FaqSection } from "@/components/v2/Closing";
import { Comparacion, DosBotones, HeroServicio, IncluyeConFotos, PrecioServicio } from "@/components/v2/Servicio";
import { AddonCallout, CasesSection, ForWhoSection } from "@/components/v2/ServiceSections";
import { VistaDoble } from "@/components/v2/Portada";
import JsonLd from "@/components/JsonLd";
import { fotos, portadas } from "@/content/fotos";
import { INICIO } from "@/content/inicio";
import { paginasWeb as c, PRECIO_PAGINA } from "@/content/paginas-web";
import { paginaV2 } from "@/lib/seo";
import { migas, preguntas, servicio } from "@/lib/schema";

// Páginas web (D-212). Copy: docs/blueprint/10-estructura-y-textos.md §3B. El sitio corporativo pasó a /paginas-web-empresas.
const PATH = "/paginas-web";

export const metadata: Metadata = paginaV2({
  path: PATH,
  title: c.meta.title,
  description: c.meta.description,
  image: "/og/og-paginas-web.png",
  imageAlt: `${c.hero.titulo} ${c.hero.tituloSigue}`,
});

export default function PaginasWeb() {
  return (
    <>
      <JsonLd
        data={[
          servicio({ nombre: "Página Lista en 5 Días", tipo: "Diseño y desarrollo de páginas web", descripcion: c.meta.description, path: PATH, precioDesde: PRECIO_PAGINA.numero, moneda: "COP" }),
          preguntas(c.faq.items),
          migas([{ nombre: "Inicio", path: INICIO }, { nombre: "Páginas web", path: PATH }]),
        ]}
      />
      <HeroServicio {...c.hero} pagina="paginas" tipo="pagina" forma="abajo" vista={<VistaDoble {...portadas.paginas} priority />} />
      <ForWhoSection {...c.paraQuien} />
      <IncluyeConFotos {...c.incluye} fotos={fotos.paginas.incluye} />
      <AddonCallout {...c.panel} />
      <Comparacion {...c.comparacion} />
      <CasesSection {...c.casos} />
      <StepsSection id="dias" {...c.dias} />
      <PrecioServicio {...c.precio} pagina="paginas" tipo="pagina" />
      <FaqSection titulo={c.faq.titulo} subtitulo="" items={c.faq.items} />
      <CtaCard cta={c.cta} botones={<DosBotones pagina="paginas" tipo="pagina" lugar="cierre" />} />
    </>
  );
}
