# CLAUDE.md — Arata San

Contexto maestro del proyecto para Claude Code. Lee este archivo antes de trabajar en cualquier build de la agencia.

---

## 1. Qué es Arata San

Agencia digital en Bogotá, Colombia (`@arata.san.web`, sitio `aratasan.com`). Diseñamos **páginas, catálogos y sistemas** para negocios que quieren clientes por internet: hechos primero para el celular, rápidos y fáciles de encontrar en Google y en la IA. Objetivo del sitio: **agendar una reunión** (`/agendar`, Cal.com).

**Ya no se vende el paquete "página + agente de WhatsApp con IA + automatización"** (v1). El chatbot con IA y la automatización dejaron de ser servicios públicos; Sara ya no se usa (D-169). La oferta vigente sale de `docs/blueprint/00-plan-maestro.md` §2 y `content/servicios.ts`:

| Servicio | Paquete | Precio | Entrega |
|---|---|---|---|
| Páginas web (`/paginas-web`; empresas en `/paginas-web-empresas`) | **Página Lista en 5 Días** (5 secciones, dominio y hosting el primer año, 2 rondas de ajustes, capacitación) | Desde $ 1.400.000 | 5 días hábiles |
| Tienda virtual (`/tienda-virtual`) | **Tienda por WhatsApp en 5 Días** (catálogo con carrito, pedido ordenado al WhatsApp, panel, inventario, un acceso por persona, primeros 30 productos, código QR y kit) | Desde $ 2.800.000 | 5 días hábiles |
| Sistemas a la medida (`/sistemas-a-medida`) | **Tu Negocio en Orden** (inventario, pedidos, reservas, menú digital, registro de clientes/CRM). Solo aplicaciones que se abren en el navegador, no en App Store ni Google Play (D-234) | Se cotiza | Según el sistema |

- **Precios fijos en pesos, IVA incluido (D-210, D-212);** sitio para empresa (`/paginas-web-empresas`) desde $ 2.450.000, con hasta 4 servicios, en 10 días hábiles (D-215). **Primer botón de las páginas de servicio: «Cotizar por WhatsApp»; segundo: «Agendar reunión»** (`lib/whatsapp.ts`).
- **Garantía de velocidad:** 90 o más en PageSpeed móvil o se sigue ajustando gratis.
- **Pago:** 50 % para arrancar y 50 % al entregar. **Mantenimiento opcional:** 15 % del valor del proyecto al mes (D-022). **Cupos:** 4 proyectos nuevos al mes, uno por semana (D-172).
- **Adicional:** panel para editar la página y ver métricas (se cotiza aparte, D-034).
- Portafolio real: Danrodedm, Ipol y Caravana (`docs/portafolio.md`; Arata Print y Boost Your Menu ocultos por ahora, D-208 y D-218). **Reseña real de Danrodedm** en su caso y en `/paginas-web` (D-235, `components/v2/Resena.tsx`, texto exacto en `content/proyectos.ts`); solo se publican reseñas reales y con permiso, y nunca se ofrece algo a cambio.

### Equipo

| Persona | Rol |
|---|---|
| Sergio | Estrategia digital, landing pages, Meta Ads, UX, contenido, diseño de producto (Figma) y **programación** (sitio, panel y builds en Claude Code, desde nov 2026). Aprueba copy y decisiones de marca. |
| Andrés | Líder comercial, relación con clientes, sourcing de producto. |
| Santiago | Automatización: flujos n8n y conexiones entre herramientas. |

Flujo típico: Sergio define el sistema/diseño (tokens Figma, marca) y lo construye con Claude Code; Santiago automatiza (n8n).

---

## 2. Reglas de lenguaje y copy (CRÍTICO)

Todo el copy (sitio, panel, carruseles y anuncios) va en **español colombiano plano**. Sin jerga de marketing. Sin voseo argentino.

Sustituciones obligatorias:

| No usar | Usar |
|---|---|
| ROI | te devuelve |
| conversión | clientes que compran |
| cargar | abrir |
| abandonan | se sale |
| ecosistemas (como jerga) | (quitar) |

Principios de copy:
- **Copy antes que diseño.** Sergio aprueba el copy en un ciclo dedicado antes de que empiece el diseño. Evita rework.
- **Varias versiones para elegir** cuando se itera copy o diseño.
- Frases directas, sin decoración.

---

## 3. Sistema de marca

**Un solo sistema para todo (D-238): sitio, panel y carruseles.** La fuente única es [`docs/sistema-de-diseno.md`](docs/sistema-de-diseno.md); esto es el resumen.

### Color

| Para qué | Valor |
|---|---|
| Fondo (`noche`) | `#020104`, liso |
| Lima: actuar, elegir y destacar | `#B6FF00`, con texto tinta encima |
| Tinta (texto sobre lima o blanco) | `#03010B` |
| Blanco (títulos y texto) | `#F3F3F5` |
| Grises (`fog`, `fog-dim`) | `#ABABB2`, `#8E8E96` |
| Morado | `#7D53FF`. **Nunca en fondos lisos, botones ni carruseles**; solo queda en gráficas y datos del panel y en la animación de la portada del Inicio (D-223) |

### Letra
- **Albert Sans**, pesos 400 y 500, sin negritas. Tamaños en `docs/sistema-de-diseno.md` §3.
- Funnel Display y Plus Jakarta Sans ya no se usan.

### Carruseles
- Fondo `#020104`; una lámina puede ir en lima liso con texto tinta. **Sin morado.**
- Foto a todo el tamaño con el texto en un panel de vidrio, o foto arriba que se funde con el fondo. Las fotos hechas con IA solo ambientan, sin caras.
- Listas con líneas finas, tabla con marco gris y gráficos con el dato en lima.
- El espacio se llena con **datos útiles y reales**, no con decoración. Sin flechas, íconos, etiquetas ni numeración de láminas.

---

## 4. Stack técnico

Se suman herramientas; no se deja ninguna. Cada proyecto usa la que mejor le sirve.

| Área | Herramienta |
|---|---|
| Páginas web de clientes (Página Lista en 5 Días) | **Astro** (D-171) |
| Sitios multi-cliente | WordPress + Elementor |
| Proyectos individuales | Framer (incluye hosting/dominio) |
| Sitio y panel de Arata San | Next.js + TypeScript + Tailwind, en Vercel |
| E-commerce | Shopify Basic + Wompi |
| Base de datos | **Supabase** (clientes) · **Neon** + Better Auth (solo el panel de Arata, D-108) |
| Agenda | Cal.com (webhook firmado al panel, D-133) |
| Automatización | n8n (Santiago) |
| IA | OpenAI |
| Ads & tracking | Meta Ads + Meta Pixel (en WordPress de clientes, con el plugin WPCode en el header; **en aratasan.com, por código con su propio permiso de cookies, D-203**); GA4 + Search Console con permiso de cookies (D-130) |

---

## 5. Carruseles de Instagram

Skill: `carrusel-studio`, **siempre con el sistema de la §3** (no con los kits de letra de la skill). De 8 a 12 láminas.

| Paso | Cómo |
|---|---|
| Texto | Parte de lo ya aprobado en el sitio (`content/`); se dan **tres portadas para elegir** |
| Armado | Un HTML con la letra, las fotos y el logo adentro, sin depender de la red. **Base: `scripts/carrusel-excel.cjs`** (`node scripts/carrusel-excel.cjs [carpeta]`) |
| Imágenes | Playwright a 1080 × 1350 px con `deviceScaleFactor: 2` → PNG de 2160 × 2700. Esperar `document.fonts.ready` y 2,5 s |
| Gráficos | Funciones que devuelven SVG, sin librerías |
| Entrega | ZIP con las láminas, HTML, vista general y texto de la publicación. Las imágenes no van al repositorio |

- La letra es la del sitio (`app/fonts/albert-sans-wght-400-500.woff2`) y el logo sale de `components/Logo.tsx`.
- Hechos con el estilo anterior: "7 Cifras de IA para tu negocio" y "Plantilla vs Profesional". Primero con el sistema nuevo: «¿Excel, un programa o una aplicación a la medida?» (dic 2026).

---

## 6. Agente de WhatsApp "Sara" (ya no se usa)

**Sara se dejó de usar (D-169, nov 2026).** No contar con ella en ningún flujo nuevo: el WhatsApp de Arata lo contesta una persona. Lo que hagan otros documentos con Sara (panel, plan maestro) es historia.

---

## 7. Apps en desarrollo (MVPs)

> **Por confirmar:** Mesa y Dental no aparecen en el blueprint v2. Hoy reservas, menú digital y CRM se venden dentro de *Tu Negocio en Orden*.

| App | Descripción | Estado |
|---|---|---|
| **Mesa** | Gestión de restaurantes | Sergio lidera diseño en Figma → Santiago construye con Claude Code |
| Dental | Gestión de clínica dental | Diseño Figma → build Claude Code |
| Dashboard cliente | Conectado a n8n + sistema de inventario por código de barras de Santiago | Planeado |

Progresión: **sistema Figma → build Claude Code**.

---

## 8. Convenciones para Claude Code

- Respetar tokens de marca y reglas de copy de este archivo en cualquier UI o contenido.
- Español colombiano plano en toda interfaz de cara al usuario.
- Secretos (API keys, tokens de Meta/OpenAI/Supabase) van en `.env`, **nunca commiteados**.
- Salidas modulares: preferir respuestas tipo tabla, no prosa larga.
- Iteración dirigida: cambios puntuales a slides/elementos específicos, no rebuilds completos.
- **Ofertas, precios, promociones, garantías, bonos o pitch:** usar la skill `alex-hormozi-pitch` (`.claude/skills/alex-hormozi-pitch/`): crear (Flujo A) o auditar (Flujo B) con el método de *$100M Offers*, sin inventar datos y con la Ley 1480 (D-196). Última auditoría: `docs/campanas/auditoria-oferta-2026-11-24.md`.
- **Anuncios de Meta:** skills `meta-ads` (operar: crear, reportes, pausar) y `meta-ads-setup` (instalar el CLI oficial `meta-ads` y sacar el token) en `.claude/skills/`. Token nunca en el chat ni en el repo; todo se crea en pausa y lo prende una persona; cuenta en COP (D-206). Paso a paso de la campaña: `docs/campanas/meta-anuncios-paso-a-paso.md`.

---

## 9. Landing v1 (retirada)

La v1 de la landing (alternancia blanco/oscuro, sin precios, CTA único a WhatsApp, LightRays) ya no aplica y se quitó de aquí: manda la §11 y [`docs/sistema-de-diseno.md`](docs/sistema-de-diseno.md). La base técnica de la §10 sigue vigente.

---

## 10. Landing page — SEO, GEO, seguridad y rendimiento (checklist reusable)

Estándar técnico para toda landing en Next.js. Todo esto quedó implementado y verificado en la landing de Arata.

### SEO (archivos que SIEMPRE deben existir)
- `app/layout.tsx` con `metadata`: `title`, `description`, `metadataBase`, **`alternates: { canonical: "/" }`**, `openGraph` (con `images`), `twitter` (con `images`), `robots`.
- **Structured data** JSON-LD (`ProfessionalService`/`Organization`) vía `<script type="application/ld+json">` con `dangerouslySetInnerHTML` de un objeto estático.
- `app/sitemap.ts` y `app/robots.ts` (Metadata Routes de Next → generan `/sitemap.xml` y `/robots.txt`).
- `app/icon.svg` = favicon (usar la marca del logo sobre fondo `#03010B`).
- `app/not-found.tsx` = 404 de marca (oscura, con vuelta al inicio), `robots: { index:false }`.
- **og:image**: PNG 1200×630. `next/og` **falla en Windows si la ruta del proyecto tiene espacios** ("ARATA SAN WEB") → genera un PNG estático con `sharp` a `public/og.png` y referéncialo en el metadata. (Sergio puede reemplazarlo con un export de Figma con el mismo nombre.)
- `<html lang="es-CO">`. Un solo `<h1>` por página.

### GEO (que las IA lean y citen el sitio)
- **`public/llms.txt`** (formato llmstxt.org): resumen del negocio + qué hacemos + contacto.
- En `robots.ts`, **permitir explícitamente** los bots de IA: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-Web, anthropic-ai, PerplexityBot, Google-Extended, Applebot-Extended, CCBot.
- Contenido **server-rendered** (SSG) para que los crawlers lo lean sin ejecutar JS.

### Seguridad
- **Cabeceras en `next.config.mjs`** (`headers()`): `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`. Además `poweredByHeader: false`.
- **⚠️ GOTCHA CRÍTICO — CSP y `unsafe-eval`:** Next en **desarrollo usa `eval`** (Hot Reload). Una CSP sin `'unsafe-eval'` rompe el `npm run dev`: no hidrata, y todo lo que depende de JS (reveals, framer, contadores) queda en `opacity:0` → **se ve solo el hero (CSS) y el resto en blanco**. Solución: incluir `'unsafe-eval'` y `ws:` **solo si `process.env.NODE_ENV === "development"`**; producción va estricta. Producción NO usa eval, así que no se rompe.
- Enlaces `target="_blank"` **siempre** con `rel="noopener noreferrer"` (anti-tabnabbing).
- Secretos en `.env` (nunca commiteados); nada de `eval`/`new Function`/`innerHTML` dinámico.
- Con dominio en Cloudflare + Vercel: modo **proxied (naranja) + SSL "Full (strict)"** suma WAF y anti-DDoS gratis (si se deja "Flexible" → bucle de redirección).
- **Cookies (Ley 1581 / Decreto 1377):** si hay Analytics o píxel, **aviso de cookies con Aceptar, Rechazar (mismo peso) y Preferencias**; nada de medición hasta que acepten (sin casillas marcadas). Consent mode de Google en "denied" por defecto y el contenedor de GTM **no se pide** sin permiso; sin `<noscript>` de GTM. Elección guardada 12 meses y reabrible desde el footer; al retirar el permiso se borran `_ga`. Base reutilizable: `lib/consentimiento.ts` + `components/CookieBanner.tsx` (D-130). **Un permiso por finalidad:** Analytics (contar visitas) y, si hay mapas de clics o grabaciones (Microsoft Clarity), un segundo permiso aparte, con los campos de formularios enmascarados (`data-clarity-mask`), la política y la casilla de autorización actualizadas en el mismo cambio (D-132, se enciende en `lib/clarity.mjs`). **Pixel de Meta (D-203):** tercer permiso «Publicidad (Meta)», mismo patrón: **encendido** con el pixel «Arata San» (ID en `lib/pixel.mjs`; se cambia o se apaga con `NEXT_PUBLIC_META_PIXEL_ID`, `"0"` = apagado; `components/PixelLoader.tsx`). **Nunca pegar el código de Meta** (abre sin permiso y su `<noscript>` mide sin preguntar); sin ID no se pide nada a Meta ni se menciona; con ID, la política, las casillas de autorización (`proveedoresDatos()`) y la CSP lo incluyen. Solo `PageView` y `Lead` (cita agendada, `lib/medir.ts`), `autoConfig` apagado y sin coincidencia avanzada.
- **Formularios:** `type`, `inputMode`, `autoComplete` y `maxLength` en cada campo; máscara de teléfono (+57 300 000 0000); limpiar caracteres de control y `< >`; validar URL con `new URL` y rechazar `javascript:`/`data:`. Si el formulario no pasa por un servidor propio (Cal.com, WhatsApp), el anti-bot es en el navegador (campo trampa, tiempo mínimo, límite de intentos) y el límite real se configura en el servicio externo. Si hay endpoint propio: rate limit en el servidor. Base: `lib/formulario.ts` (D-131).

### Rendimiento
- Página estática (SSG), fuentes locales con `display: swap`, gráficos en SVG (sin peso de imágenes).
- **Diferir dependencias pesadas** con `next/dynamic` + `ssr:false` (ej. `ogl`/LightRays) para sacarlas del bundle inicial. First Load objetivo < 150 KB.
- **Reveals al scroll: usar `IntersectionObserver` (fuera del hilo principal) + un chequeo inmediato de `getBoundingClientRect` al montar** (helper `lib/inview.ts`). NO listeners de `scroll` por elemento (causan reflow/jank en móvil). El chequeo al montar cubre recargas a mitad de página que el observer solo no revelaría.
- Animar solo **`transform` y `opacity`** (compuestas por GPU). Evitar animar `width/height/top/left` (PageSpeed: "animaciones no compuestas").
- `browserslist` a navegadores modernos en `package.json` → reduce el "JavaScript heredado".

### Verificación (evitar falsos positivos)
- Para animaciones, medir **visibilidad real** (`opacity`, `is-visible`), NO solo `textContent`/conteo de nodos (leen el DOM aunque esté invisible).
- En el panel oculto de Claude el scroll y el `IntersectionObserver` no disparan; usar componentes con temporizador (ej. el chat en loop) como prueba de hidratación.
- Opacidades Tailwind: solo pasos válidos de la escala (o extenderlos en config). `bg-white/8` NO es válido → sale invisible.

---

## 11. Sitio de agencia v2 (publicado desde nov 2026)

Sitio de agencia con un único objetivo: **agendar reuniones**, y con foco en que lo encuentren en Google (`docs/blueprint/08-plan-seo-y-clientes.md`). Servicios y precios en la §1; las aplicaciones a la medida **se cotizan, sin precio publicado**. Promesa central: mobile-first y optimización. Estrategia de captación: método Hormozi. **Diseño v2: solo fondo oscuro, `#020104` (token `noche`, D-145; antes `#03010B`)** (reemplaza la alternancia blanco/oscuro de la v1) y **paquetes con precio visibles** (reemplaza "sin precios" de la v1).

- **Antes de trabajar en el sitio, lee [`docs/README.md`](docs/README.md)** y el plan maestro en `docs/blueprint/00-plan-maestro.md` (fase actual, decisiones pendientes).
- Toda decisión nueva se registra en `docs/decisiones.md`. **Número único para todo el proyecto (D-194):** pídelo con `npx -y tsx scripts/prueba-decisiones.ts --siguiente` (mira también `main`) y corre la prueba sin `--siguiente` antes de unir a `main`; si choca, se renumera la rama. En el código se cita la decisión vigente; una archivada solo como historia.
- Solo se construye lo que está `Aprobado` en el blueprint. Orden: oferta → copy → diseño → construcción.
- La base técnica de la sección 10 sigue vigente para la v2.
- **Sistema de diseño: [`docs/sistema-de-diseno.md`](docs/sistema-de-diseno.md) (v2.7) es la fuente única** para el sitio, el panel y todo producto nuevo; vistas previas en el artefacto «Arata San» (https://claude.ai/artifact/GtT3zLjfseXgTcjeRkeyih). **No se lleva en la página `/sistema`** (D-219). Resumen del **sitio** (D-220 a D-224 y D-237): fondo `#020104` liso (única excepción: «Gradient Blinds» en la portada del Inicio, `FondoPortada`, D-223); **Albert Sans** con dos pesos (400 y 500) y **seis tamaños** (`text-v2-hero`, `-h2`, `-h3`, `-lead`, base y sm); **lima para actuar, elegir y destacar** (botón principal lima con texto tinta `.v2-primario`, opción elegida lima sólido, tarjeta destacada lima liso `.v2-destacada` con botón negro adentro); blanco `#F3F3F5`, grises neutros (`fog` `#ABABB2`, `fog-dim` `#8E8E96`) y negro para lo demás; todo lo que se toca es **píldora** y va **solo con texto**; tarjetas translúcidas (`.v2-card`), tablas con marco gris y cuerpo negro (`.v2-tabla`), nuestra columna apenas más clara, sin lima (D-223); «lo que incluye» en carrusel de dos líneas con foto (`components/v2/Tarjetas.tsx`, imágenes en `content/tarjetas.ts`), listas que se tocan y cambian la foto (`components/v2/PuntosInteractivos.tsx`, `content/escenas.ts`), «Es para ti si…» en bento con foto, un cuadro lima y uno blanco (`ForWhoSection`, D-224), títulos de sección con `components/v2/Titulo.tsx` (se despliegan; D-222); las fotos hechas con IA solo ambientan, sin caras, y se revisan en grande antes de publicar: manos, pantallas, objetos, hacia dónde mira cada persona y la ropa (D-225, D-239); listas con líneas finas; íconos Phosphor `light`, sin íconos decorativos. **No usar en el sitio:** palabra en cursiva o de otro color en un título, etiqueta en píldora encima del título, luces, brillos, haces, líneas o cuadrícula de fondo, degradados de color, vidrio que no flote sobre una foto, grano, tarjeta dentro de tarjeta, numeración `01` en listas, mayúsculas separadas, flechas en botones y enlaces, cifras inventadas, negritas, botones morados, naranja, dos estilos para un componente. El **panel** usa el mismo sistema (D-226). Las decisiones reemplazadas están en `docs/decisiones-archivo.md`.
- **Guías (D-227, D-233, D-236):** `/guias` y `/guias/[slug]`, todo en `content/guias.ts` (tablas con `components/v2/Tabla.tsx`). Hay cuatro: precio de una página web, precio de una tienda virtual, catálogo de WhatsApp o tienda propia, y Excel, programa o aplicación a la medida (enlazada desde `/sistemas-a-medida`). Al agregar una: `lib/whatsapp.ts` (`PAGINA_POR_RUTA`), `content/llms.ts`, imagen en `scripts/og-v2.cjs` y foto en `fotosEnlaces` (`content/tarjetas.ts`). Los precios de terceros se leen en la página de cada empresa, llevan fuente en `docs/blueprint/10-estructura-y-textos.md` y se revisan cada 6 meses. Títulos de Google: máximo 60 letras; descripciones: 155.
- **«Sigue por aquí» (D-237):** al final de cada guía, tarjetas con la foto de lo que se recomienda y un panel de vidrio con el **título en lima** (`MasGuia`, `components/v2/Guia.tsx`).
- **Landings de campaña (D-189):** **en pausa desde dic 2026 (D-230): la campaña terminó, no trabajar en ellas sin que Sergio lo pida.** en `/lp/…` dentro del mismo sitio, grupo `app/(v2)/(campana)/` (sin menú, footer corto, siempre `noindex` y fuera del sitemap). Textos propios en `content/campanas/` que parten de los del sitio. Primera: `/lp/catalogos` (Meta, Tienda por WhatsApp). **Sus botones van directo al calendario** (`/lp/catalogos/agendar`, D-197): sin las preguntas de `/agendar` (son del sitio); el origen y el precio viajan en las notas de Cal.com («Necesito», «Inversión») y el WhatsApp lo pide Cal.com (pregunta `whatsapp`, lo lee `lib/panel/cal.ts`). Oferta de noviembre (D-198): «Todo lo que incluye tu tienda» antes del precio, bonos (te subimos tus primeros 30 productos, código QR para el local y los empaques, kit para compartir la tienda; D-201, como cupones que se recogen en un mazo al bajar, D-202), garantía «Te la dejamos funcionando» y máximo 8 tiendas al mes solo en esta campaña.
- **Sitio v2 lanzado el 9 nov 2026 (D-091):** el Inicio v2 está en `/` y `/v2` redirige allí. Páginas en `app/(v2)/(sitio)/` (comparten menú y footer), componentes en `components/v2/`, contenido en `content/` (textos y portafolio se editan ahí), tokens v2 en `tailwind.config.ts`. Interruptor de lanzamiento y SEO: `lib/lanzamiento.ts`, `lib/seo.ts`, `lib/schema.ts`; lista de lanzamiento en `docs/blueprint/06-seo-geo-velocidad.md` §6. Construcción y agenda: `docs/blueprint/05-construccion.md`. Reglas de velocidad aprendidas: `docs/blueprint/04-sistema-de-diseno.md` §12.

---

## 12. Panel del cliente (desde nov 2026)

Panel **primero para Arata San** y después **solo para clientes de página web o de aplicación a la medida** (D-106, D-122). **A los clientes de catálogo NO se les monta este modelo de panel**: tienen su propio sistema y su propia base; nunca mezclarlos. Eso es distinto de la lista de **Clientes de Arata** dentro del panel de la agencia: ahí va **cualquier cliente de cualquier servicio** (página, catálogo, sistema, mantenimiento). Módulos: **Resumen** (ventas, visitas, Instagram, clientes que compran), **Clientes**, **Proyectos** (tablero por fases) y **Mi sitio** (títulos, descripciones, botones). Mismo sistema de diseño que el sitio (`docs/sistema-de-diseno.md`), con modo oscuro y claro.

- **Antes de trabajar en el panel, lee [`docs/panel-cliente/README.md`](docs/panel-cliente/README.md).** Es el blueprint para repetirlo en cada cliente.
- Rutas en `app/(panel)/panel/`, componentes en `components/panel/`, contrato de datos en `content/panel/tipos.ts`, datos solo por `lib/panel/datos.ts` (`obtenerPanel()`).
- Hoy usa un negocio **de ejemplo** marcado en pantalla (`negocio.demo`). Nunca mostrar datos demo a un cliente real.
- **Base: Neon (solo este proyecto) + acceso con Better Auth: contraseña + doble factor (TOTP) + códigos de respaldo** (D-108; reemplaza Supabase en el panel). La base nunca se expone al navegador: solo el servidor consulta, por `lib/panel/sesion.ts`. Barreras: `proxy.ts` + layout de `(app)`. Migraciones en `db/panel/`, scripts `scripts/panel-migrar.mjs` y `scripts/panel-crear-usuario.mjs`, guía en `docs/panel-cliente/05-acceso-y-seguridad.md`. Sin `DATABASE_URL`/`BETTER_AUTH_SECRET`, el panel queda en modo ejemplo. Nunca apuntar a la base de un catálogo.
- **Finanzas y Equipo (`/panel/finanzas`, `/panel/equipo`): solo Arata San** (D-109), nunca para clientes. Venta = proyecto cerrado (COP). **Reparto (D-118):** ganancia = valor − gastos; primero los días trabajados (quién hizo qué × días × valor del día, $ 80.000, 1 día = 8 h, medios días) y lo que queda en partes iguales entre socios activos + Arata; se congela al cerrar. Roles: Sergio `dueno` (todo; solo él cambia el valor del día y el equipo), Andrés `finanzas` (edita Finanzas), Santiago `equipo` (ve y marca pasos). Cálculos en `lib/panel/finanzas/calculo.ts` (prueba: `npx -y tsx scripts/prueba-finanzas.ts`), guía en `docs/panel-cliente/06-finanzas.md`.
- **Clientes y servicios son listas** (tablas `clientes`, `servicios`): en los proyectos se eligen, nunca texto libre (D-110). Clientes de Arata y "Mi sitio" ya leen datos reales; Mi sitio parte de `content/inicio.ts` y guarda en Neon sin publicar todavía al sitio (D-111).
- **Estilo del panel:** barra lateral a la izquierda (en celular, pestañas abajo), contenido en `canvas` redondeado; **Albert Sans** (400 y 500) con la escala de `tailwind.panel.config.ts` y botones, enlaces y pestañas **solo con texto** (D-226); modo oscuro y claro con interruptor al lado de la campana (cookie `pn-tema`); colores como variables de `[data-tema]` en `styles/panel.src.css` + `tailwind.panel.config.ts` (**nunca colores fijos en componentes**, salvo lima y tinta). Mismos componentes que el sitio (§11 y `docs/sistema-de-diseno.md`): `.pn-primario` lima, `.pn-secundario`, `.pn-pildora` / `.pn-pildora-activa` (lima sólido), `Pill` en semáforo (ámbar atención, verde bien, rojo mal), destacada `.v2-glass` en lima liso, `.pn-aviso` al revés del fondo (oscuro: blanco con letras negras; claro: negro con letras blancas), `.pn-interno` (sin borde), tablas `TablaPanel`, contador lima en el menú. Menú elegido y cuenta: negros con ícono lima en claro, **lima con texto tinta en oscuro** (D-167). Cifras grandes: lima en oscuro, tinta en claro (`.pn-cifra`). En claro el dato va en morado. Logo del panel de un solo color. El acceso va siempre en oscuro. Guía: `docs/panel-cliente/03-sistema-de-diseno.md`.
- **Proyectos de Arata (`/panel/proyectos`)**: grid + detalle `/panel/proyectos/[id]`; etapa y avance se calculan de los pasos (`fin_tareas`), plantillas por servicio en `lib/panel/finanzas/procesos.ts` (D-112).
- **Resumen de Arata con datos reales** (`lib/panel/resumen/agencia.ts`, prueba `scripts/prueba-resumen.ts`); visitas e Instagram pendientes de n8n (D-114). Todos pueden **marcar pasos** de proyectos (D-113); crear o quitar pasos es de `dueno` y `finanzas`. **Quién trabajó (D-125):** los días se ponen por persona y área (no por paso, D-124 revirtió D-123): en el formulario del proyecto al elegir "Cerrado" (con reparto en vivo, se guarda junto) o en la ficha del proyecto; solo `dueno`/`finanzas`.
- **Publicación (D-115): `panel.aratasan.com`, proyecto de Vercel aparte** del mismo repo (`PANEL_SOLO=1` + claves); el sitio solo lleva `PANEL_URL` (redirige `/panel`) y ninguna clave. Redirecciones fijas en `next.config.mjs`. **CSS del panel aparte y compilado FUERA de Next (D-135):** fuente `styles/panel.src.css` + `tailwind.panel.config.ts` → `styles/panel.generated.css` con `npm run panel:css` (lo corren solos `npm run build` y `npm run dev`, que además lo vigila); el layout del panel importa el generado. **Nunca usar `@config` ni dos configuraciones de Tailwind dentro de lo que procesa Next:** en Vercel, según el archivo que se procese primero, el sitio quedaba compilado con la configuración del panel y se veía sin estilos (título de 16 px, layout desarmado) y el panel **no importa piezas del sitio** (usa `components/panel/LogoPanel.tsx`, `lib/panel/inview.ts`): si las importara, Next las movería a archivos compartidos y el sitio descargaría más. Pasos en `docs/panel-cliente/05-acceso-y-seguridad.md` §3b.
- **Mi sitio publica (D-117):** Guardar = borrador (`config_sitio.datos`); Publicar = `config_sitio.publicado` + Deploy Hook (`SITIO_DEPLOY_HOOK`, solo en el panel). El sitio lee `panel.aratasan.com/api/sitio` **al construirse** (`lib/sitio-textos.ts`) y sigue estático; si el panel no responde, la construcción falla (o `SITIO_SIN_PANEL=1`). En el panel de la agencia no va "Escribirle a Arata San".
- **Historial y avisos (D-119):** toda acción del servidor llama `registrar()` (`lib/panel/historial.ts`): quién, qué, cuándo, antes → después; `importante: true` además manda aviso al celular (`lib/panel/push.ts`, Web Push con VAPID). Borrar proyectos y clientes: solo `dueno` (proyecto: alerta + escribir el nombre). Notificaciones en `/panel/notificaciones` (alertas de entrega `lib/panel/alertas.ts` + historial). **Notificaciones de cada persona (D-185):** campana y «Mis notificaciones» = cambios de otros de las últimas 24 h (se van solas), borrar una (X o deslizar) o «Borrar todas» solo para quien las borra (`notificaciones_borradas`, `borradas_hasta`, migración 020, `lib/panel/notificaciones.ts`, `components/panel/ListaNotificaciones.tsx`); el historial no se borra (pestaña «Historial del panel»). Aviso diario 8 a. m.: `app/api/avisos/diario` con `CRON_SECRET` (`vercel.json`). Clientes: nombre + celular, país y ciudad desde tablas (`paises`, `ciudades`; ciudad solo Colombia). Formularios con máscaras (`lib/panel/mascaras.ts`, `components/panel/campos.tsx`) y `*` / "Opcional". Pruebas: `scripts/prueba-alertas.ts`, `scripts/prueba-mascaras.ts`.
- **Interesados desde Cal.com (D-133):** quien agenda en `/agendar` llega por webhook firmado (`app/api/cal/webhook`, `CAL_WEBHOOK_SECRET` solo en el panel, `lib/panel/cal.ts`) a la tabla `interesados`, al historial como "Cal.com" y como aviso al celular de todos (`registrarSistema`). Clientes → pestaña **Interesados**: entrar a la llamada, "Confirmar y pasar a cliente" (abre el formulario lleno; `confirmarInteresado`) o "No avanzó". Con confirmación manual en Cal.com (D-134), la solicitud queda **Por aceptar en Cal.com** (`por_aceptar`) hasta aceptarla o rechazarla allá. **En espera (D-144):** «Poner en espera» con nota + plazo (1 día a 1 semana, `PLAZOS`), recordatorio al celular un día antes y el día del plazo (en `app/api/avisos/diario`, tabla `avisos_interesados`), notas en `interesado_notas` y botón «Escribirle por WhatsApp» con el mensaje de `mensajeSeguimiento()`. Confirman Sergio y Andrés; borra solo Sergio. Código del navegador importa de `lib/panel/clientes/interesados.ts`, nunca de `lib/panel/cal.ts` (usa `node:crypto`). Prueba: `npx -y tsx scripts/prueba-cal.ts`. Guía en `docs/panel-cliente/05-acceso-y-seguridad.md` §3e.
- **Prospectos (D-173):** pestaña de Clientes (orden **Prospectos · Interesados · Clientes**) con los negocios que encontró **Sellbird** (Google Maps vía Scavio). Tabla `prospectos` (migración `db/panel/016_prospectos.sql`), clasificación pura en `lib/panel/clientes/prospectos.ts` (rubro, servicio sugerido, página, titular **empresa / persona natural / por verificar**, prioridad por puntos: sin página propia +3, reseñas +1/+2, calificación ≥ 4,3 +1, empresa con NIT +1; alta ≥ 5, media ≥ 3). Perfil de cada negocio con el porqué de su prioridad y enlace al RUES; Sergio y Andrés cambian estado, titular y notas (`guardarProspecto`, recalcula la prioridad), solo Sergio borra. **«No contactar» es para siempre** (Ley 1581): solo Sergio lo quita. Importar: `npx -y tsx scripts/panel-importar-prospectos.ts archivo.csv` (o `--sql`); reimportar no pisa estado, notas ni titular editado. Prueba: `npx -y tsx scripts/prueba-prospectos.ts`. Solo datos que el negocio publicó. **Botón «Escribirle por WhatsApp» (D-174):** mensaje **versión B (usted)** de `mensajeProspecto()`, firmado por quien está en sesión, con saludo según la hora de Bogotá, de dónde salió el número y «responda NO»; solo a celulares (`whatsappDe`), nunca a «No contactar» ni «No le interesa». Al tocarlo pasa a «Contactado» (`marcarContactado`). El enlace `aratasan.com/agendar?tipo=…&p=<código de 10>` hace que `BookingFlow` agregue `Referencia:` a las notas de Cal.com y el webhook une el interesado con su prospecto, que pasa solo a «Agendó» (`vincularProspecto`). Si ya tiene página, el mensaje ofrece la auditoría gratis. **Buscar más prospectos (D-179):** botón en Prospectos (Sergio y Andrés) que consulta Google Maps por **Scavio** desde el servidor (`SCAVIO_API_KEY` solo en `arata-panel`; 1 crédito = 1 página de hasta 20 negocios). Nicho y zona de `lib/panel/clientes/nichos.ts`, costo y saldo antes de gastar, no repite una página pagada en 90 días, filtros de lo que se guarda y descartados recuperables gratis (`prospecto_busquedas`, migración 017). Prioridad con enfoque **«Ya vende por internet»** (redes sin sistema +3, página sin sistema +2, celular +1, cadena grande −2) o «Necesita página». Acciones en `app/(panel)/panel/(app)/clientes/buscar.ts`, pantalla `components/panel/BuscarProspectos.tsx`. Prueba: `npx -y tsx scripts/prueba-buscar-prospectos.ts`.
- **Tareas (D-181, `/panel/tareas`, solo la agencia):** vista general = tablero por estado como Notion (D-184: Por hacer rojo, En curso ámbar, Hecha verde; arrastrar entre columnas y botón «¡Hecha!»); otras pestañas: semana de lunes a viernes (D-182; arrastrar entre días, «Sin fecha», «Atrasadas»; lo del sábado o domingo solo sale en la Tabla) y tabla tipo Notion. Campos: título, detalles, área (D-188: fijas `AREAS` proyectos, marketing, desarrollo, finanzas, diseño + «Agregar área» en `tarea_areas`, migración 023; quita solo Sergio si no tiene tareas), proyecto opcional (sale en la ficha del proyecto), responsables (uno o varios, D-186, `tarea_responsables`, migración 021), rango de fechas (Desde/Hasta, D-187, `fecha_fin`, migración 022; arrastrar con el dedo en el celular, `arrastreTactil.ts`), prioridad urgente/alta/media/baja, estado por hacer/en curso/hecha, lista de chequeo (`tarea_items`) y comentarios (`tarea_comentarios`). Los tres crean y asignan; borra solo Sergio. Aviso al asignar y al comentar (`avisarA`), resumen de las 8 a. m. por persona (`avisos_tareas`) y contador en el menú. **Recordatorio (D-183):** el mismo día, 1 día (24 h), 2 días o 1 semana antes, con el aviso de las 8 a. m. a quien tiene la tarea y a quien lo puso (`avisos_recordatorios`, migración 019). Estado y prioridad en semáforo; la tarjeta muestra el nombre del responsable. **Menú lateral recogible** (cookie `pn-menu`, solo íconos). Tabla `agencia_tareas` (migración 018; la vieja `tareas` es del panel de ejemplo). Lógica pura en `lib/panel/tareas/tareas.ts`, acciones en `app/(panel)/panel/(app)/tareas/acciones.ts`, pantalla en `components/panel/tareas/`. Prueba: `npx -y tsx scripts/prueba-tareas.ts`.
- **Reglas de producción (D-116):** `BETTER_AUTH_SECRET` igual donde se use la misma base (cifra el doble factor); fechas siempre en Bogotá con `lib/panel/fecha.ts` (la base está en `America/Bogota`, el servidor en UTC); el panel no carga Google Analytics.
- Datos: n8n (GA4, Instagram, ventas) llena métricas. Panel siempre `noindex` y bloqueado en `robots.txt`.
- Palabras del panel: "clientes que compran" (no "conversión"), "visitas", "visualizaciones", "portada", "botón" (glosario en `docs/panel-cliente/03-sistema-de-diseno.md` §7).

---

*Este archivo reemplaza cualquier versión previa del sistema de marca. Última actualización: 24 dic 2026 (hasta D-239).*
