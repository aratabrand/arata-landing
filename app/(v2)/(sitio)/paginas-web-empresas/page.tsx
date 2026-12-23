import type { Metadata } from "next";
import { StepsSection } from "@/components/v2/HomeSections";
import { CtaCard, FaqSection } from "@/components/v2/Closing";
import { Comparacion, DosBotones, HeroServicio, IncluyeConFotos, PrecioServicio } from "@/components/v2/Servicio";
import { CasesSection, ForWhoSection } from "@/components/v2/ServiceSections";
import { VistaPaginas } from "@/components/v2/Portada";
import JsonLd from "@/components/JsonLd";
import { empresas as c, PRECIO_EMPRESA } from "@/content/empresas";
import { fotos, portadas } from "@/content/fotos";
import { INICIO } from "@/content/inicio";
import { paginaV2 } from "@/lib/seo";
import { migas, preguntas, servicio } from "@/lib/schema";

// Páginas web para empresas (D-215): sale del bloque corporativo de /paginas-web. Copy: 10-estructura-y-textos.md §3E.
const PATH = "/paginas-web-empresas";

export const metadata: Metadata = paginaV2({
  path: PATH,
  title: c.meta.title,
  description: c.meta.description,
  image: "/og/og-paginas-web-empresas.png",
  imageAlt: `${c.hero.titulo} ${c.hero.tituloSigue}`,
});

export default function PaginasWebEmpresas() {
  return (
    <>
      <JsonLd
        data={[
          servicio({ nombre: "Sitio Corporativo con Panel", tipo: "Diseño y desarrollo de sitios web para empresas", descripcion: c.meta.description, path: PATH, precioDesde: PRECIO_EMPRESA.numero, moneda: "COP" }),
          preguntas(c.faq.items),
          migas([{ nombre: "Inicio", path: INICIO }, { nombre: "Páginas web", path: "/paginas-web" }, { nombre: "Para empresas", path: PATH }]),
        ]}
      />
      <HeroServicio {...c.hero} pagina="empresas" tipo="pagina" forma="abajo" vista={<VistaPaginas paginas={portadas.empresas} />} />
      <ForWhoSection {...c.paraQuien} />
      <IncluyeConFotos {...c.incluye} fotos={fotos.empresas.incluye} />
      <Comparacion {...c.comparacion} />
      <CasesSection {...c.casos} />
      <StepsSection id="proceso" {...c.proceso} />
      <PrecioServicio {...c.precio} pagina="empresas" tipo="pagina" />
      <FaqSection titulo={c.faq.titulo} subtitulo="" items={c.faq.items} />
      <CtaCard cta={c.cta} botones={<DosBotones pagina="empresas" tipo="pagina" lugar="cierre" />} />
    </>
  );
}
