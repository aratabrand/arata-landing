// Carrusel de Instagram «¿Excel, un programa o una aplicación a la medida?» con el sistema de diseño del sitio (D-238).
// Uso: node scripts/carrusel-excel.cjs [carpeta de salida]. Sin carpeta, en la temporal del equipo; las imágenes no van al repositorio.
// Los textos salen de content/guias.ts (D-236): si cambian los precios allá, se cambian también aquí.
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const sharp = require("sharp");
const R = path.join(__dirname, "..") + path.sep;
const SALIDA = path.resolve(process.argv[2] || path.join(require("os").tmpdir(), "carrusel-excel"));
fs.mkdirSync(SALIDA, { recursive: true });

const b64 = (f) => fs.readFileSync(R + f).toString("base64");
const img = (f) => `data:image/webp;base64,${b64("public/" + f)}`;
const sp = "\u00A0";
const tsx = fs.readFileSync(R + "components/Logo.tsx", "utf8");
const trazos = [...tsx.matchAll(/<path[^>]*\/>/g)]
  .map((m) => m[0].replace(/fillRule/g, "fill-rule").replace(/clipRule/g, "clip-rule").replace(/fill=\{c\}/g, 'fill="#F3F3F5"'))
  .join("");
const logo = `<footer><svg class="logo" viewBox="0 0 680 119">${trazos}</svg></footer>`;

const S = (id, cls, h) => `<section class="s ${cls}" id="${id}">${h}${logo}</section>`;
const lista = (a) => `<ul class="l">${a.map((t) => `<li>${t}</li>`).join("")}</ul>`;
const foto = (f, pos) => `<img class="bg" alt="" src="${img(f)}" style="object-position:${pos}">`;
const panel = (t, x, extra = "") => `<div class="vidrio"><h1>${t}</h1><p class="lead">${x}</p>${extra}</div>`;

function rangos() {
  const W = 912;
  const x = (v) => (v / 180) * W;
  const datos = [
    ["Treinta", "Ventas, gastos e inventario", 39.9, 79.9, "$ 39.900 o $ 79.900"],
    ["AgendaPro", "Citas y reservas", 29.9, 150, "$ 29.900 a $ 150.000"],
    ["Alegra", "Contabilidad y factura electrónica", 74.9, 163.9, "$ 74.900 a $ 163.900"],
  ];
  let o = "";
  datos.forEach(([n, q, a, b, t], i) => {
    const y = i * 196;
    o += `<text x="0" y="${y + 40}" class="n">${n}</text><text x="${W}" y="${y + 40}" text-anchor="end" class="v">${t}</text><text x="0" y="${y + 84}" class="q">${q}</text>`;
    o += `<rect x="0" y="${y + 114}" width="${W}" height="22" rx="11" fill="#1B1B1F"/><rect x="${x(a)}" y="${y + 114}" width="${x(b) - x(a)}" height="22" rx="11" fill="#B6FF00"/>`;
  });
  [0, 60, 120, 180].forEach((v, i) => {
    o += `<text x="${x(v)}" y="574" class="e" text-anchor="${i === 0 ? "start" : i === 3 ? "end" : "middle"}">${v ? `$ ${v}.000` : "$ 0"}</text>`;
  });
  return `<svg viewBox="0 0 ${W} 584">${o}</svg>`;
}

function cuenta() {
  const datos = [["1 año", 1966800], ["2 años", 3933600], ["3 años", 5900400]];
  const H = 430, bw = 280, g = 40;
  let o = "";
  datos.forEach(([a, v], i) => {
    const h = (v / 5900400) * H, x = i * (bw + g), y = 70 + H - h;
    o += `<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="32" fill="${i === 2 ? "#B6FF00" : "#1B1B1F"}"/>`;
    o += `<text x="${x + bw / 2}" y="${y - 24}" text-anchor="middle" class="v">$ ${v.toLocaleString("de-DE")}</text>`;
    o += `<text x="${x + bw / 2}" y="${70 + H + 52}" text-anchor="middle" class="q">${a}</text>`;
  });
  return `<svg viewBox="0 0 920 565">${o}</svg>`;
}

const laminas = [
  S("01-portada-a", "foto", foto("escenas/cuaderno.webp", "50% 35%") + panel("¿Excel, un programa o una aplicación a la medida?", "Cuándo te sirve cada uno y cuánto cuesta.")),
  S("01-portada-b", "cen", `<p class="lead">Un programa de $${sp}163.900 al mes, en tres años:</p><p class="xl">$${sp}5.900.400</p><p class="lead">Cuándo vale la pena pagarlo, cuándo te alcanza con Excel y cuándo hacer el tuyo.</p>`),
  S("01-portada-c", "lima cen", `<h1 class="g">¿Tu negocio ya no cabe en Excel?</h1><p class="lead">Mira si te sirve un programa ya hecho o una aplicación a la medida.</p>`),
  S("02", "", `<h2>La respuesta corta</h2><div class="tri"><div class="card"><p>Si manejas pocos datos y trabajas solo</p><strong>Excel</strong></div><div class="blanca"><p>Si necesitas algo que muchos negocios hacen igual, como facturar o dar citas</p><strong>Un programa ya hecho</strong></div><div class="limac"><p>Si ninguno encaja con tu forma de trabajar, o ya usas varios a la vez</p><strong>Una aplicación a la medida</strong></div></div>`),
  S("03", "foto deg", foto("tarjetas/escribir.webp", "50% 74%;height:900px") + `<h2>Quédate en Excel si…</h2>` + lista(["Trabajas solo o con una persona más", "Manejas pocos productos, clientes o citas", "Todavía estás cambiando la forma de trabajar"])),
  S("04", "foto deg", foto("tarjetas/barberia.webp", "50% 42%;height:760px") + `<h2>Paga un programa ya hecho si…</h2>` + lista(["Lo que necesitas lo hacen igual muchos negocios", "Quieres empezar esta semana", "Puedes cambiar tu forma de trabajar para usarlo"])),
  S("05", "", `<h2>Cuánto cuesta un programa ya hecho</h2><div class="tabla"><div class="franja"><span>Precio al mes</span><span>Diciembre de 2026</span></div><div class="cuerpo">${rangos()}</div></div><p class="nota">Planes para negocios pequeños, pagando mes a mes, según la página de cada empresa.</p>`),
  S("06", "", `<h2>Haz la cuenta a tres años</h2><p class="lead">Un programa de $${sp}163.900 al mes.</p><div class="graf">${cuenta()}</div><p class="nota">Una aplicación a la medida se paga una vez, pero también tiene gastos después: dominio, hosting y mantenimiento, si lo quieres.</p>`),
  S("07", "foto deg alto", foto("tarjetas/bodega.webp", "50% 62%;height:640px") + `<h2>Haz una aplicación a la medida si…</h2>` + lista(["Usas dos o tres programas y pasas datos de uno a otro a mano", "Tienes precios, permisos o pasos que ningún programa maneja", "Cada persona de tu equipo debe ver cosas distintas", "Ya probaste un programa y terminaste otra vez en Excel"])),
  S("08", "caso", `<h2>Un ejemplo nuestro: Ipol</h2><img class="cap" alt="" src="${img("portafolio/capturas/ipol-2.webp")}">` + lista(["El local y la tienda en línea usan un solo inventario", "Los mayoristas van aparte, con sus precios", "Cada persona entra con su usuario"])),
  S("09", "", `<h2>Qué tener claro antes de pedir una cotización</h2>` + lista(["Qué haces hoy a mano, paso a paso", "Qué es lo primero que quieres arreglar", "Quién la va a usar y qué puede ver cada persona", "Qué programas usas hoy y cuáles quieres dejar", "Qué datos quieres ver cada semana"])),
  S("10", "foto", foto("tarjetas/oficina.webp", "50% 0") + panel("Cuéntanos qué haces hoy a mano y te decimos cuál de las tres te sirve.", "Si te alcanza con Excel o con un programa ya hecho, también te lo decimos.", `<span class="pil">Escríbenos por mensaje directo</span><p class="mini">La guía completa está en aratasan.com/guias</p>`)),
];

const css = `
@font-face{font-family:A;font-weight:400 500;src:url(data:font/woff2;base64,${b64("app/fonts/albert-sans-wght-400-500.woff2")}) format("woff2")}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#222;display:flex;flex-wrap:wrap;gap:24px;font-family:A;font-weight:400;color:#F3F3F5}
.s{position:relative;width:1080px;height:1350px;background:#020104;padding:92px 80px 180px;display:flex;flex-direction:column;text-align:left;overflow:hidden;isolation:isolate}
h1,h2,strong,.xl,.pil,.franja span:first-child{font-weight:500}
h1{font-size:92px;line-height:1.05;letter-spacing:-.035em;text-wrap:balance}
h1.g{font-size:148px;line-height:1}
h2{font-size:84px;line-height:1.06;letter-spacing:-.03em;text-wrap:balance}
.xl{font-size:172px;line-height:1;letter-spacing:-.05em;color:#B6FF00;white-space:nowrap;margin:26px 0 8px -8px}
.lead{font-size:42px;line-height:1.4;margin-top:28px;color:#ABABB2;text-wrap:pretty}
.cen{justify-content:center}.cen .lead{font-size:48px;line-height:1.35;max-width:880px;text-wrap:balance}
.lima{background:#B6FF00;color:#03010B}.lima .lead{color:#03010B;margin-top:44px}.lima .logo path{fill:#03010B}
footer{position:absolute;left:80px;bottom:76px}.logo{display:block;height:44px;width:252px}
.l{list-style:none;margin:auto 0}
.l li{border-top:2px solid rgba(255,255,255,.14);padding:42px 0;font-size:46px;line-height:1.28;letter-spacing:-.012em;text-wrap:balance}
.l li:last-child{border-bottom:2px solid rgba(255,255,255,.14)}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.foto{justify-content:flex-end}
.deg::before{content:"";position:absolute;inset:0 0 auto;height:902px;z-index:-1;background:linear-gradient(to top,#020104 2%,rgba(2,1,4,.8) 24%,rgba(2,1,4,0) 62%)}#\\30 4::before{height:762px}
.deg.alto::before{height:642px}
.deg .l{margin:44px 0 0}.deg .l li{padding:32px 0;font-size:44px}.alto .l{margin-top:36px}.alto .l li{padding:21px 0;font-size:40px}
.vidrio{background:rgba(12,12,16,.64);border:2px solid rgba(255,255,255,.18);backdrop-filter:blur(32px) saturate(1.25);border-radius:44px;padding:54px 52px 58px;margin:0 -32px}
.vidrio h1{color:#B6FF00}.vidrio .lead{color:rgba(255,255,255,.88)}
.pil{display:inline-block;margin-top:44px;background:#B6FF00;color:#03010B;border-radius:99px;padding:28px 46px;font-size:40px;letter-spacing:-.01em}
.mini{margin-top:26px;font-size:34px;color:rgba(255,255,255,.8)}
.tri{margin:auto 0;display:grid;gap:22px}.tri>div{border-radius:40px;padding:46px 48px 50px}
.card{background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.022));border:2px solid rgba(255,255,255,.1)}
.blanca{background:#F3F3F5;color:#03010B}.limac{background:#B6FF00;color:#03010B}
.tri p{font-size:38px;line-height:1.32;text-wrap:pretty}.card p{color:#ABABB2}
.tri strong{display:block;margin-top:18px;font-size:64px;line-height:1.05;letter-spacing:-.03em}
.tabla{margin:44px -20px 0;border-radius:40px;background:#17171A;padding:10px}
.franja{display:flex;justify-content:space-between;align-items:center;padding:26px 34px 30px;font-size:36px}
.franja span:last-child{color:#ABABB2;font-size:30px}
.cuerpo{border-radius:30px;background:#0A0A0C;padding:44px 34px 26px}.cuerpo svg,.graf svg{display:block;width:100%;height:auto}
.nota{margin-top:auto;font-size:33px;line-height:1.42;color:#ABABB2;text-wrap:balance}
svg text{fill:#F3F3F5;font-family:A}
svg .n,svg .v{font-weight:500;letter-spacing:-.02em}svg .n{font-size:48px}svg .v{font-size:43px}
svg .q{font-size:33px;fill:#ABABB2}svg .e{font-size:28px;fill:#8E8E96}
.graf{margin:auto 0}
.cap{width:960px;height:550px;object-fit:cover;object-position:50% 0;margin:48px -20px 0;border-radius:32px;border:2px solid rgba(255,255,255,.12)}
.caso .l{margin:auto 0 0}.caso .l li{padding:27px 0;font-size:40px}
`;

const html = `<!DOCTYPE html><html lang="es-CO"><meta charset="utf-8"><title>Carrusel · ¿Excel, un programa o una aplicación?</title><style>${css}</style><body>${laminas.join("")}</body></html>`;
const archivo = path.join(SALIDA, "carrusel-excel.html");
fs.writeFileSync(archivo, html);

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await p.goto("file://" + archivo);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(2500);
  const info = await p.$$eval(".s", (a) =>
    a.map((s) => {
      const f = s.querySelector("footer").getBoundingClientRect();
      const r = s.getBoundingClientRect();
      const m = [...s.children].filter((c) => c.tagName !== "FOOTER" && !c.matches(".bg")).map((c) => c.getBoundingClientRect());
      return { id: s.id, arriba: Math.round(Math.min(...m.map((x) => x.top)) - r.top), abajo: Math.round(f.top - Math.max(...m.map((x) => x.bottom))), ancho: s.scrollWidth > 1080 ? "SE SALE" : "ok" };
    })
  );
  console.log(info.map((x) => Object.values(x).join(" ")).join("\n"));
  const c = [];
  for (const [i, { id }] of info.entries()) {
    const png = path.join(SALIDA, id + ".png");
    await p.locator(`[id="${id}"]`).screenshot({ path: png });
    c.push({ input: await sharp(png).resize(400).png().toBuffer(), left: (i % 4) * 412, top: Math.floor(i / 4) * 512 });
  }
  await b.close();
  await sharp({ create: { width: 1636, height: 1524, channels: 3, background: "#555" } }).composite(c).png().toFile(path.join(SALIDA, "vista.png"));
})();
