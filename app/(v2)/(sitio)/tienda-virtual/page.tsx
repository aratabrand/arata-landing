import type { Metadata } from "next";
import { escenasTienda } from "@/content/escenas";
import { ProblemSection, StepsSection } from "@/components/v2/HomeSections";
import { CtaCard, FaqSection } from "@/components/v2/Closing";
import { Comparacion, DosBotones, HeroServicio, PrecioServicio, TiendaYPedido } from "@/components/v2/Servicio";
import CasosExito from "@/components/v2/CasosExito";
import Tarjetas from "@/components/v2/Tarjetas";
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
      <ProblemSection id="problema-tienda" titulo={c.problema.titulo} cierre="" items={c.problema.items} escenas={escenasTienda} />
      <Tarjetas servicio="tienda" {...c.incluye} />
      <Comparacion {...c.comparacion} />
      <CasosExito id="casos" servicio="catalogo" textos={c.casos} />
      <StepsSection id="proceso" {...c.proceso} />
      <PrecioServicio {...c.precio} pagina="tienda" tipo="catalogo" />
      <FaqSection titulo={c.faq.titulo} subtitulo="" items={c.faq.items} />
      <CtaCard cta={c.cta} botones={<DosBotones pagina="tienda" tipo="catalogo" lugar="cierre" />} />
    </>
  );
}
