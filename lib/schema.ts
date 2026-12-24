import { site } from "@/lib/site";
import type { Proyecto } from "@/content/proyectos";

// Datos estructurados (schema.org) del sitio v2 (Fase 5, D-087). Objetos estáticos
// a partir de content/: nada que escriba el usuario entra aquí.

export const AGENCIA_ID = `${site.url}/#agencia`;
const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);

/** Agencia v2. Reemplaza al JSON-LD de la v1 en app/layout.tsx al lanzar (Fase 6). */
export const agenciaV2 = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": AGENCIA_ID,
  name: site.name,
  alternateName: ["Arata San Web", "Arata San Agencia Digital"],
  description:
    "Agencia de diseño web y desarrollo de aplicaciones en Bogotá: páginas web, tiendas virtuales y sistemas a la medida para negocios. Páginas listas en 5 días hábiles desde $ 1.400.000 y tiendas virtuales con pedidos por WhatsApp desde $ 2.800.000, con garantía de velocidad de 90 o más en Google.",
  slogan: "Páginas web y aplicaciones hechas para tu negocio.",
  url: site.url,
  logo: abs("/icon.svg"),
  image: abs("/og/og-v2.png"),
  email: "contacto@aratasan.com",
  telephone: "+573134011189",
  areaServed: { "@type": "Country", name: "Colombia" },
  address: { "@type": "PostalAddress", addressLocality: "Bogotá", addressRegion: "Bogotá D.C.", addressCountry: "CO" },
  priceRange: "Desde $ 1.400.000 COP",
  knowsAbout: [
    "Diseño de páginas web",
    "Landing pages",
    "Tiendas virtuales con pedidos por WhatsApp",
    "Desarrollo de aplicaciones y sistemas a la medida",
    "Diseño mobile-first",
    "Velocidad web (PageSpeed)",
    "SEO y GEO",
  ],
  sameAs: [site.instagram],
};

export function servicio({
  nombre,
  descripcion,
  path,
  precioDesde,
  moneda = "USD",
  tipo,
}: {
  nombre: string;
  descripcion: string;
  path: string;
  precioDesde?: number;
  /** COP en las páginas con precio en pesos (D-210). */
  moneda?: "USD" | "COP";
  tipo: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${abs(path)}#servicio`,
    name: nombre,
    serviceType: tipo,
    description: descripcion,
    url: abs(path),
    provider: { "@id": AGENCIA_ID },
    areaServed: { "@type": "Country", name: "Colombia" },
    ...(precioDesde
      ? {
          offers: {
            "@type": "Offer",
            url: abs("/agendar"),
            priceCurrency: moneda,
            price: precioDesde,
            priceSpecification: { "@type": "PriceSpecification", minPrice: precioDesde, priceCurrency: moneda },
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };
}

export function preguntas(items: { p: string; r: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.p,
      acceptedAnswer: { "@type": "Answer", text: i.r },
    })),
  };
}

export function migas(items: { nombre: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.nombre, item: abs(it.path) })),
  };
}

export function caso(p: Proyecto) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${abs(`/portafolio/${p.slug}`)}#caso`,
    name: `${p.nombre}: ${p.titulo}`,
    headline: p.titulo,
    description: p.problema,
    url: abs(`/portafolio/${p.slug}`),
    image: abs(p.capturas[0]?.src ?? "/og/og-v2.png"),
    creator: { "@id": AGENCIA_ID },
    about: p.ficha.sector,
    ...(p.ficha.ciudad ? { locationCreated: { "@type": "Place", name: p.ficha.ciudad } } : {}),
    mainEntityOfPage: abs(`/portafolio/${p.slug}`),
    workExample: { "@type": "WebSite", name: p.nombre, url: p.url },
  };
}

export function coleccion(items: Proyecto[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Portafolio de Arata San",
    url: abs("/portafolio"),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: abs(`/portafolio/${p.slug}`),
        name: p.nombre,
      })),
    },
  };
}

/** Guía escrita por una persona del equipo (D-227). */
export function articulo({ titulo, descripcion, path, imagen, autor, cargo, publicada, revisada }: { titulo: string; descripcion: string; path: string; imagen: string; autor: string; cargo: string; publicada: string; revisada: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${abs(path)}#articulo`,
    headline: titulo,
    description: descripcion,
    url: abs(path),
    mainEntityOfPage: abs(path),
    image: abs(imagen),
    inLanguage: "es-CO",
    datePublished: publicada,
    dateModified: revisada,
    author: { "@type": "Person", name: autor, jobTitle: cargo, worksFor: { "@id": AGENCIA_ID } },
    publisher: { "@id": AGENCIA_ID },
  };
}
