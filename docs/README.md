# Blueprint Arata San — sitios de agencia que agendan reuniones

Este folder documenta **todo** el proceso de construcción del sitio de agencia de Arata San, para repetirlo en futuras páginas (propias o de clientes) sin empezar de cero.

> **Regla:** si se decidió, se escribe. Si se construyó, se documenta. Nada queda solo en el chat.

---

## Cómo está organizado

| Archivo | Qué contiene | Fase |
|---|---|---|
| [`sistema-de-diseno.md`](sistema-de-diseno.md) | **Sistema de diseño de Arata San**: fuente única para el sitio, el panel y todo producto nuevo (colores oscuro y claro, botones, tarjetas, íconos, fondo, velocidad, cómo aplicarlo) | Todas |
| [`blueprint/00-plan-maestro.md`](blueprint/00-plan-maestro.md) | Objetivo, alcance, mapa del sitio, fases, estado y decisiones pendientes | 0 |
| [`blueprint/01-estrategia-hormozi.md`](blueprint/01-estrategia-hormozi.md) | Paquetes y precios, avatar, ecuación de valor, nombres, garantías, gancho, embudo y guion de llamada | 1 |
| [`blueprint/02-arquitectura.md`](blueprint/02-arquitectura.md) | Menú, flujo de agendamiento y estructura sección por sección de cada página | 2 |
| [`blueprint/03-copy.md`](blueprint/03-copy.md) | Copy de cada página con versiones para elegir (todas las páginas) | 2 |
| [`blueprint/04-sistema-de-diseno.md`](blueprint/04-sistema-de-diseno.md) | Detalle del sitio: inventario de componentes, implementación en código, reglas de velocidad y §13 (qué se probó y se descartó y qué piezas se comparten con el panel). Las reglas visuales mandan desde `sistema-de-diseno.md` | 3 |
| [`blueprint/05-construccion.md`](blueprint/05-construccion.md) | Rutas, carpetas, flujo de agenda, eventos de GTM, configuración de Cal.com y pendientes de lanzamiento | 4 |
| [`blueprint/06-seo-geo-velocidad.md`](blueprint/06-seo-geo-velocidad.md) | SEO por página, datos estructurados, GEO (`llms.txt`), velocidad medida, legal y **lista de lanzamiento** | 5 |
| [`blueprint/07-medicion-lanzamiento.md`](blueprint/07-medicion-lanzamiento.md) | Estado del lanzamiento, eventos que envía el sitio, **guía para instalar GA4 en GTM** y qué mirar cada semana | 6 |
| [`blueprint/08-plan-seo-y-clientes.md`](blueprint/08-plan-seo-y-clientes.md) | **Plan para conseguir clientes por Google** (borrador): diagnóstico, competencia, palabras clave, estructura, botones, fases y cómo se mide | 8 |
| [`blueprint/09-oferta-y-mensaje.md`](blueprint/09-oferta-y-mensaje.md) | **Oferta y mensaje** para negocios que venden por WhatsApp (aprobado, D-210): cliente, comparación, titulares, garantía, precios en pesos y objeciones | 9 |
| [`blueprint/10-estructura-y-textos.md`](blueprint/10-estructura-y-textos.md) | **Estructura del sitio y textos nuevos** (estructura y Tienda virtual aprobadas, D-211; Páginas web e Inicio por aprobar) | 10 |
| [`blueprint/11-rediseno.md`](blueprint/11-rediseno.md) | **Rediseño visual** (D-219): referencias, qué cambió, origen de cada imagen y textos del equipo por aprobar | 11 |
| [`portafolio.md`](portafolio.md) | Casos de estudio: problema → solución → resultado de cada proyecto | 0–2 |
| [`campanas/auditoria-oferta-2026-11-24.md`](campanas/auditoria-oferta-2026-11-24.md) | **Auditoría de la oferta** con el método Hormozi (skill `alex-hormozi-pitch`): puntaje, fugas, riesgos y mejoras por prioridad | Campañas |
| [`campanas/meta-tienda-whatsapp.md`](campanas/meta-tienda-whatsapp.md) | **Campaña de Meta** de Tienda por WhatsApp: pruebas de la landing `/lp/catalogos`, dolores del comerciante, ángulos de anuncio, mejoras por prioridad y copy para aprobar | Campañas |
| [`decisiones.md`](decisiones.md) | Bitácora de cada decisión vigente: qué, cuándo, quién y por qué | Todas |
| [`decisiones-archivo.md`](decisiones-archivo.md) | Decisiones reemplazadas del todo (historia, no se aplican) | — |
| [`panel-cliente/`](panel-cliente/README.md) | **Blueprint del panel del cliente** (`/panel`): plan, módulos, modelo de datos, diseño y cómo montarlo para cada cliente | Aparte |

Los archivos sin enlace todavía no existen: se crean al llegar a su fase.

### Dónde se ve en vivo (Fase 3)

| Ruta | Qué es |
|---|---|
| `/v2` | Muestra del Inicio v2 con el copy aprobado |
| `/sistema` | Guía viva de tokens y componentes v2 |

Ambas están ocultas a Google (`noindex`) y se revisan en el preview de Vercel de la rama. El código vive en `components/v2/` y el contenido en `content/`.

---

## Cómo usar este blueprint en una página nueva

1. Copia `00-plan-maestro.md` y llena las decisiones de la Fase 0 para el nuevo proyecto.
2. Recorre `01-estrategia-hormozi.md` con el avatar y la oferta del nuevo negocio. **No se escribe copy sin oferta aprobada.**
3. Sigue las fases en orden. Cada fase tiene una **puerta**: no se pasa a la siguiente sin la aprobación indicada.
4. Usa las checklists de las fases 5 y 6 antes de publicar.

---

## Convenciones de documentación

- **Encabezado de estado** en cada archivo: `Estado`, `Versión`, `Última actualización`, `Aprueba`.
- **Estados posibles:** `Borrador` → `En revisión` → `Aprobado`. Solo lo `Aprobado` se construye.
- **Decisiones:** toda decisión va a `decisiones.md` con un ID (`D-001`, `D-002`…), único para todo el proyecto. El número se pide con `npx -y tsx scripts/prueba-decisiones.ts --siguiente` y la bitácora se revisa con la misma prueba sin `--siguiente` antes de unir a `main` (D-194). Si una decisión cambia, no se borra: se marca como reemplazada y se enlaza la nueva; cuando ya no queda nada vigente de ella, se pasa a `decisiones-archivo.md`.
- **Copy:** español colombiano plano, según las reglas de `CLAUDE.md` §2. Esto aplica también a estos documentos cuando muestran texto que irá al sitio.
- **Nada inventado:** métricas, testimonios y logos de clientes solo si son reales y verificables.
