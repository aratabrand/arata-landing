// Genera las imágenes para compartir (Open Graph 1200×630) del sitio v2 (Fase 5, D-087).
// Uso:  node scripts/og-v2.cjs   → escribe public/og/*.png
// Render con Playwright (Chromium) y la letra del sitio (Albert Sans) en base64
// (sin red). Se usa en vez de next/og porque falla en Windows con espacios en la
// ruta (CLAUDE.md §10). Sergio puede reemplazar cualquier PNG con un export de Figma
// del mismo nombre.
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const sharp = require("sharp");

const raiz = path.join(__dirname, "..");
const b64 = (f) => fs.readFileSync(path.join(raiz, f)).toString("base64");
const captura = (slug, n = 1) => `data:image/webp;base64,${b64(`public/portafolio/capturas/${slug}-${n}.webp`)}`;

// Logo desde el componente (mismo dibujo, en blanco)
const logoTsx = fs.readFileSync(path.join(raiz, "components/Logo.tsx"), "utf8");
const paths = [...logoTsx.matchAll(/<path[^>]*\/>/g)]
  .map((m) => m[0].replace(/fillRule=/g, "fill-rule=").replace(/clipRule=/g, "clip-rule=").replace(/fill=\{c\}/g, 'fill="#FFFFFF"'))
  .join("");
const logo = `<svg viewBox="0 0 680 119" width="194" height="34" style="align-self:flex-start;flex:none" xmlns="http://www.w3.org/2000/svg">${paths}</svg>`;

const css = `
@font-face{font-family:Albert;font-weight:400 500;src:url(data:font/woff2;base64,${b64("app/fonts/albert-sans-wght-400-500.woff2")}) format('woff2')}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#020104;color:#F3F3F5;font-family:Albert,sans-serif;position:relative}
.wrap{position:absolute;inset:0;padding:56px 64px;display:flex;flex-direction:column}
h1{font-weight:500;letter-spacing:-.035em;line-height:1.08;margin-top:64px;text-wrap:balance}
.sub{margin-top:24px;font-size:26px;line-height:1.4;color:#ABABB2}
.pie{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;font-size:24px;color:#ABABB2}
.pie b{color:#F3F3F5;font-weight:500}
.marco{position:absolute;border-radius:16px;overflow:hidden;background:#0F0F12;outline:10px solid #020104}
.marco img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top}
`;

const pagina = (cuerpo) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${cuerpo}</body></html>`;

const conCaptura = ({ etiqueta, titulo, sigue, pie, img, img2 }) =>
  pagina(`
  <div class="marco" style="left:690px;top:110px;width:620px"><img src="${img}"></div>
  ${img2 ? `<div class="marco" style="left:600px;top:370px;width:300px"><img src="${img2}"></div>` : ""}
  <div class="wrap" style="width:640px">
    ${logo}
    <h1 style="font-size:${(titulo + (sigue || "")).length > 62 ? 46 : 54}px;width:500px">${titulo}${sigue ? ` ${sigue}` : ""}</h1>
    <p class="sub" style="width:480px">${etiqueta}</p>
    <div class="pie" style="width:520px"><span>${pie}</span></div>
  </div>`);

const { proyectos } = (() => {
  // Lee los datos mínimos de los casos sin compilar TypeScript
  const src = fs.readFileSync(path.join(raiz, "content/proyectos.ts"), "utf8");
  // Solo campos del primer nivel del proyecto (4 espacios), no los de `proceso` o `ficha`
  const campo = (bloque, k) => (bloque.match(new RegExp(`^    ${k}: "([^"]+)"`, "m")) || [])[1];
  const bloques = src.split(/\n  \{\n/).slice(1).filter((b) => !/^    oculto: true/m.test(b));
  return {
    proyectos: bloques.map((b) => ({
      slug: campo(b, "slug"),
      nombre: campo(b, "nombre"),
      etiqueta: campo(b, "etiqueta"),
      titulo: campo(b, "titulo"),
    })),
  };
})();

const piezas = [
  {
    nombre: "og-v2",
    html: conCaptura({
      etiqueta: "Agencia de diseño web y desarrollo de aplicaciones",
      titulo: "Páginas web y aplicaciones",
      sigue: "hechas para tu negocio.",
      pie: "<b>Desde $ 1.400.000</b>",
      img: captura("caravana"),
      img2: captura("ipol"),
    }),
  },
  {
    nombre: "og-paginas-web",
    html: conCaptura({
      etiqueta: "Páginas web en Bogotá",
      titulo: "Te hacemos la página web de tu negocio,",
      sigue: "lista en 5 días.",
      pie: "<b>Desde $ 1.400.000</b> · Velocidad 90+",
      img: captura("danrodedm"),
      img2: captura("danrodedm", 2),
    }),
  },
  {
    nombre: "og-paginas-web-empresas",
    html: conCaptura({
      etiqueta: "Páginas web para empresas",
      titulo: "El sitio web de tu empresa,",
      sigue: "con una página para cada servicio.",
      pie: "<b>Desde $ 2.450.000</b> · Blog y panel incluidos",
      img: captura("danrodedm"),
      img2: captura("danrodedm", 2),
    }),
  },
  {
    nombre: "og-catalogos-y-sistemas",
    html: conCaptura({
      etiqueta: "Tienda por WhatsApp en 5 Días",
      titulo: "Tu tienda lista en 5 días.",
      sigue: "Los pedidos te llegan al WhatsApp.",
      pie: "<b>Desde $ 2.800.000</b> · Lista en 5 días hábiles",
      img: captura("caravana"),
      img2: captura("ipol"),
    }),
  },
  {
    nombre: "og-tienda-virtual",
    html: conCaptura({
      etiqueta: "Tienda virtual",
      titulo: "Te hacemos tu tienda virtual.",
      sigue: "Los pedidos te llegan al WhatsApp.",
      pie: "<b>Desde $ 2.800.000</b> · Lista en 5 días hábiles",
      img: captura("ipol"),
      img2: captura("caravana"),
    }),
  },
  {
    nombre: "og-sistemas-a-medida",
    html: conCaptura({
      etiqueta: "Aplicaciones y sistemas a la medida",
      titulo: "Tu negocio en orden,",
      sigue: "sin cuadernos ni Excel.",
      pie: "Inventario · Pedidos · Reservas · Clientes",
      img: captura("ipol", 2),
      img2: captura("caravana", 2),
    }),
  },
  {
    nombre: "og-portafolio",
    html: conCaptura({
      etiqueta: proyectos.map((p) => p.nombre).join(", "),
      titulo: "Trabajos reales,",
      sigue: "negocios reales.",
      pie: "<b>aratasan.com</b>",
      img: captura("ipol"),
      img2: captura("danrodedm"),
    }),
  },
  {
    nombre: "og-guia-pagina-web",
    html: conCaptura({ etiqueta: "Guía de precios en pesos", titulo: "¿Cuánto cuesta una página web en Colombia?", pie: "Precios revisados en diciembre de 2026", img: captura("danrodedm"), img2: captura("danrodedm", 2) }),
  },
  {
    nombre: "og-guia-tienda-virtual",
    html: conCaptura({ etiqueta: "Guía de precios en pesos", titulo: "¿Cuánto cuesta una tienda virtual en Colombia?", pie: "Precios revisados en diciembre de 2026", img: captura("ipol"), img2: captura("caravana") }),
  },
  {
    nombre: "og-guia-catalogo-whatsapp",
    html: conCaptura({ etiqueta: "Guía para vender por WhatsApp", titulo: "¿Catálogo de WhatsApp o tienda propia?", pie: "Revisada en diciembre de 2026", img: captura("caravana"), img2: captura("ipol") }),
  },
  {
    nombre: "og-guia-excel-aplicacion",
    html: conCaptura({ etiqueta: "Guía para ordenar tu negocio", titulo: "¿Excel, un programa ya hecho o una aplicación a la medida?", pie: "Precios revisados en diciembre de 2026", img: captura("ipol", 2), img2: captura("caravana", 2) }),
  },
  ...proyectos.map((p) => ({
    nombre: `og-caso-${p.slug}`,
    html: conCaptura({ etiqueta: `${p.nombre} · ${p.etiqueta}`, titulo: p.titulo, pie: "Caso de Arata San", img: captura(p.slug), img2: captura(p.slug, 2) }),
  })),
];

(async () => {
  const navegador = await chromium.launch();
  const page = await navegador.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  // node scripts/og-v2.cjs og-tienda-virtual … → solo esas
  const solo = process.argv.slice(2);
  for (const pz of piezas.filter((p) => !solo.length || solo.includes(p.nombre))) {
    await page.setContent(pz.html, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const png = await page.screenshot({ type: "png" });
    const salida = path.join(raiz, "public/og", `${pz.nombre}.png`);
    await sharp(png).png({ palette: true, quality: 88, compressionLevel: 9, effort: 10 }).toFile(salida);
    console.log(pz.nombre, Math.round(fs.statSync(salida).size / 1024), "KB");
  }
  await navegador.close();
})();
