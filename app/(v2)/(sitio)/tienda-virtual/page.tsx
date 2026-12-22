import type { Metadata } from "next";
import { ProblemSection, StepsSection } from "@/components/v2/HomeSections";
import { CtaCard, FaqSection } from "@/components/v2/Closing";
import { CasoAncho, Comparacion, DosBotones, HeroServicio, PrecioServicio, TiendaYPedido } from "@/components/v2/Servicio";
import CasosExito from "@/components/v2/CasosExito";
import IncludesBento from "@/components/v2/IncludesBento";
import JsonLd from "@/components/JsonLd";
import { INICIO } from "@/content/inicio";
import { PRECIO_TIENDA, tienda as c } from "@/content/tienda";
import { paginaV2 } from "@/lib/seo";
import { migas, preguntas, servicio } from "@/lib/schema";

// Tienda virtual (D-211): recibe a /catalogos-y-sistemas. Copy: docs/blueprint/10-estructura-y-textos.md §3.
const PATH = "/tienda-virtual";

export const metadata: Metadata = paginaV2({
  path: PATH,
  title: c.meta.title,
  description: c.meta.description,
  image: "/og/og-tienda-virtual.png",
  imageAlt: `${c.hero.titulo} ${c.hero.tituloSigue}`,
});

export default function TiendaVirtual() {
  return (
    <>
      <JsonLd
        data={[
          servicio({ nombre: "Tienda por WhatsApp en 5 Días", tipo: "Tienda virtual con pedidos por WhatsApp", descripcion: c.meta.description, path: PATH, precioDesde: PRECIO_TIENDA.numero, moneda: "COP" }),
          preguntas(c.faq.items),
          migas([{ nombre: "Inicio", path: INICIO }, { nombre: "Tienda virtual", path: PATH }]),
        ]}
      />
      <HeroServicio {...c.hero} pagina="tienda" tipo="catalogo">
        <TiendaYPedido slug="ipol" pedido={c.hero.pedido} />
      </HeroServicio>
      <ProblemSection id="problema-tienda" titulo={c.problema.titulo} cierre="" items={c.problema.items} />
      <IncludesBento
        id="incluye"
        titulo={c.incluye.titulo}
        items={c.incluye.items}
        // 11 puntos en 4 columnas: estos tres ocupan dos y la grilla queda completa
        celdas={{
          productos: { clase: "lg:col-span-2", alto: "my-auto h-28 max-h-36" },
          kit: { clase: "lg:col-span-2", alto: "my-auto h-28 max-h-36" },
          ajustes: { clase: "sm:col-span-2", alto: "my-auto h-28 max-h-36" },
        }}
      />
      <Comparacion {...c.comparacion} />
      <CasosExito id="casos" servicio="catalogo" textos={c.casos} pie={<CasoAncho {...c.casos.ipol} />} />
      <StepsSection id="proceso" {...c.proceso} />
      <PrecioServicio {...c.precio} pagina="tienda" tipo="catalogo" />
      <FaqSection titulo={c.faq.titulo} subtitulo="" items={c.faq.items} />
      <CtaCard cta={c.cta} botones={<DosBotones pagina="tienda" tipo="catalogo" lugar="cierre" />} />
    </>
  );
}
