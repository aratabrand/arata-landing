# 08 — Plan para que nos encuentren en Google y nos escriban

| Estado | Versión | Última actualización | Aprueba |
|---|---|---|---|
| **Posición aprobada (D-209); lo demás, por aprobar** | 0.2 | 22 dic 2026 | Sergio |

Orden: **datos → oferta y posición → palabras clave y estructura → textos → diseño → contenido y reseñas**. El rediseño de secciones (tarea final de `00-plan-maestro.md` §9) es la fase 5 de este plan.

---

## 1. Qué está pasando (Search Console, 3 meses, 22 dic 2026)

| Dato | Valor | Qué significa |
|---|---|---|
| Clics | 11 | Casi nadie llega desde Google |
| Impresiones | 213 | Google casi no nos muestra |
| Posición media | 10,7 | Sale casi todo de búsquedas con nuestro nombre; no mide lo que vendemos |
| Búsquedas visibles | «www.aratasan.com» 43, «web development» 35, «arata» 16, «arata san» 8 y tres sueltas | **Ninguna es de un cliente buscando nuestros servicios en español** |
| Páginas con clics | Inicio 11, portafolio 2, catálogos 1 | `/paginas-web`, la página del servicio principal, no aparece |

**El primer problema es de visitas, no de botones.** Cuenta con supuestos nuestros (2 de cada 100 visitas escriben o agendan; se cierra 1 de cada 4):

| Visitas | Contactos | Clientes |
|---|---|---|
| 11 (lo que trajo Google en 3 meses) | 0,2 | 0 |
| 200 | 4 | 1 |
| 800 al mes | 16 | 4 (nuestros cupos) |

Con 11 visitas, que nadie agende es lo esperable. **Falta ver Google Analytics:** cuánta gente llega por Instagram, WhatsApp, anuncios o directo, y en qué paso de `/agendar` se sale (evento `agendar_paso`). Analytics solo cuenta a quien acepta las cookies, así que muestra menos de lo real.

**Analytics, 26 nov a 23 dic 2026 (capturas de Sergio):** 32 personas, 71 visitas, 6 eventos clave. Origen de las visitas: directo 39, Instagram (perfil) 9, Google 8, anuncios de Meta 6 o más. Entran por el Inicio (33), `/lp/catalogos` (18) y `/agendar` (9). 18 de las 32 personas, en Bogotá. Son datos incompletos: hasta D-231 no se contaba la primera página de quien aceptaba las cookies, y hay visitas del equipo. Por nombre: 10 personas vieron `/agendar`, 2 pasaron del primer paso, 5 abrieron el calendario y 3 agendaron (6 citas, probablemente pruebas); ver D-232. Con esto se cierra la fase 1.

## 2. Lo que encontré en nuestro sitio

| # | Hallazgo | Por qué importa |
|---|---|---|
| 1 | **«página web», «sitio web», «diseño web», «tienda virtual» y «tienda online» no aparecen ni una vez** en el texto visible de las páginas del sitemap. Solo está «Diseño de páginas web» en los datos estructurados y «tienda en línea» en catálogos, portafolio y dos casos | Son las palabras que usa la gente. Nosotros decimos «sitios y páginas», «catálogos y sistemas» |
| 2 | Títulos con nombres nuestros: «Sitios y páginas · Página lista en 5 días…» | Google no sabe para qué búsqueda mostrarnos |
| 3 | `/catalogos-y-sistemas` mezcla dos servicios distintos | Quien busca una tienda y quien busca un sistema de reservas no buscan lo mismo |
| 4 | «Bogotá» casi no aparece (en `/paginas-web`, solo en el pie de página) | Los competidores tienen una página para «diseño de páginas web en Bogotá» |
| 5 | Precios en dólares (D-028) | Las agencias colombianas revisadas publican en pesos |
| 6 | Un solo camino: agendar. WhatsApp está una vez por página y no entre los botones principales | Es un paso grande para alguien que apenas nos conoce: 3 preguntas, datos y calendario. Casi todas las agencias dejan cotizar por WhatsApp |
| 7 | Sin testimonios ni reseñas de Google a la vista | Hay competidores que muestran 36 y 124 reseñas |
| 8 | No hay contenido que responda preguntas (precio, comparaciones, cómo hacer) | Es donde los competidores aparecen primero |

Lo técnico ya está bien (velocidad, datos estructurados, sitemap, un H1 por página): no hay que rehacerlo.

## 3. Cómo lo hacen los demás

Leído de los resultados de búsqueda; la red de la sesión no dejó abrir las páginas completas. Los precios y reseñas son lo que cada empresa dice de sí misma.

**Agencias**

| Empresa | Qué ofrece |
|---|---|
| [Nova Web](https://novawebcolombia.com/precio-pagina-web) | Landing en **5 días**, desde $ 399.000 |
| [Webdiseño](https://webdiseno.co/landing-page-ia-bogota/) | Landing en 3 a 5 días, desde $ 400.000 |
| [Marketing CPE](https://marketingcpe.com.co/agencia-de-diseno-web-bogota/) | Desde $ 680.000, 7 días, garantía de satisfacción de 60 días, 36 reseñas |
| [Vokko](https://vokkoagency.com/blog/cuanto-cuesta-una-landing-page-en-colombia/) | Landing en **5 días hábiles**, $ 900.000 a $ 1.200.000 |
| [Adictiva Media](https://adictivamedia.com/diseno-de-paginas-web-bogota) | Landing $ 1.490.000, web profesional $ 2.490.000, corporativa $ 3.690.000; corrige errores gratis 1 año |
| [Codwelt](https://codwelt.com/paginas-web-en-bogota/) | Desde $ 2.320.000, 124 reseñas |
| [Creativos Web](https://creativosweb.com.co/diseno-de-paginas-web-bogota/) | Suscripción desde $ 233.000 al mes |
| [Cangrejo Digital](https://cangrejodigital.com/diseno-web/bogota/) | Guías por sector: inmobiliarias, restaurantes, odontólogos |

**Catálogos por WhatsApp que uno arma solo**

| Empresa | Precio |
|---|---|
| [Captálogo](https://captalogo.com/) | Gratis hasta 30 productos; Pro $ 299.000 al año, con inventario y punto de venta |
| [Comerciaya](https://www.comerciaya.com/) | Gratis hasta 10 productos; Pro $ 79.900 al mes, con precios de mayorista e inventario |
| [Vercatalogo](https://vercatalogo.com/) | Gratis hasta 25 productos |

**Lo que se repite en los que aparecen:** una página por servicio y ciudad («diseño de páginas web en Bogotá»), precio en pesos en el título, guías de «cuánto cuesta… en Colombia 2026», WhatsApp para cotizar, reseñas de Google y preguntas frecuentes.

**Lo que nos cambia la estrategia**

1. **«5 días» ya no nos diferencia solo.** Hay varios que lo prometen, y más baratos: nuestros 400 USD son unos $ 1.400.000 (con la misma cuenta de la landing: 800 USD = $ 2.800.000).
2. **La tienda compite con herramientas gratis.** Hay que explicar por qué pagar $ 2.800.000 una vez en vez de una mensualidad pequeña: te la montamos, es tuya, lleva tu marca y se adapta a cómo vendes (mostrador, mayoristas, inventario).

## 4. Posición: A, elegida por Sergio (D-209)

| | Idea | A favor | En contra |
|---|---|---|---|
| **A ★** | **Páginas y tiendas para negocios que venden por WhatsApp.** «Te ordenamos la venta: del chat a una tienda propia con pedidos e inventario» | Tenemos la prueba (Ipol, Caravana). Menos competencia directa que «agencia de diseño web». Une los dos servicios | La página de 5 secciones queda como segunda puerta |
| B | Diseño de páginas web rápidas en Bogotá | Es lo que más empresas ofrecen y buscan posicionar | Competencia alta, con años de reseñas y precios más bajos |
| C | Sistemas a medida para pymes | Proyectos más grandes | Se busca menos claro, venta más larga y solo hay un paquete cotizado |

Recomiendo **A como mensaje principal**, con una página fuerte para B que recoja a quien busca «página web».

## 5. Palabras clave y a qué página va cada una

Salen de cómo titulan los competidores y de los resultados. **No hay volumen de búsquedas:** se ajusta con Search Console después de publicar (D-211). Regla: una intención, una página.

| Prioridad | Qué busca la persona | Palabras | Página |
|---|---|---|---|
| 1 | Quiero una tienda para vender | tienda virtual, crear tienda virtual, tienda online Colombia, catálogo para WhatsApp, catálogo digital con carrito | `/tienda-virtual` (nueva, sale de `/catalogos-y-sistemas`) |
| 1 | Quiero una página | diseño de páginas web en Bogotá, páginas web Bogotá, página web para mi negocio, landing page | `/paginas-web` (misma dirección, texto nuevo) |
| 1 | ¿Cuánto cuesta? | cuánto cuesta una página web en Colombia, cuánto cuesta una tienda virtual | Dos guías en `/guias` |
| 2 | Soy empresa | página web corporativa, página web para empresas | `/paginas-web-empresas` (sale del bloque de `/paginas-web`) |
| 2 | Quiero ordenar mi negocio | sistema de inventario y pedidos, sistema de reservas, menú digital, software a la medida para pymes | `/sistemas-a-medida` (sale de `/catalogos-y-sistemas`) |
| 2 | Estoy comparando | catálogo de WhatsApp o tienda propia, Shopify o tienda a la medida | Guías |
| 3 | Vendo esto | tienda virtual para accesorios de celular, para mayoristas; página web para maquinaria; menú digital para restaurantes | Páginas por sector, **solo donde hay un caso real** (Ipol, Caravana, Danrodedm, Boost Your Menu) |
| 3 | ¿Cómo vendo mejor? | cómo vender por WhatsApp, cómo organizar pedidos de WhatsApp | Guías |

**No hacer:** la misma página repetida cambiando la ciudad ni decenas de artículos en serie. Google lo trata como [páginas puerta y contenido masivo](https://developers.google.com/search/docs/essentials/spam-policies).

`/catalogos-y-sistemas` se redirige de forma permanente a `/tienda-virtual`, y se cambian menú, sitemap, `llms.txt` y enlaces internos en el mismo cambio. `/lp/catalogos` sigue `noindex` para anuncios.

## 6. Cómo hacemos que escriban o agenden

| Quién llega | Botón | Qué pasa |
|---|---|---|
| Listo para hablar | **Cotizar por WhatsApp** | Abre el chat con un mensaje según la página («Hola, quiero una tienda virtual para…») |
| Quiere más seguridad | **Agendar reunión** | `/agendar` como hoy; quitar la pregunta de inversión o dejarla opcional |
| Ya tiene página | **Auditoría gratis** | Ya existe, escondida como cuarta opción de `/agendar`: necesita su propio lugar |

- WhatsApp y agendar visibles arriba, junto al precio y fijos en el celular.
- Precios en pesos, con dólares como referencia para clientes de afuera.
- Reseñas y testimonios junto al precio, no al final.
- Medir por separado: clic a WhatsApp, inicio de agenda, cita confirmada.

Cambia la regla de un solo destino (agendar): necesita aprobación de Sergio y que Andrés pueda contestar rápido.

## 7. Estructura de cada página

**Inicio:** 1) qué hacemos, para quién y desde cuánto + dos botones · 2) logos y reseñas · 3) el problema de vender por chat · 4) elige qué necesitas (tienda, página, sistema) · 5) caso con antes y después · 6) por qué nosotros y no una plantilla o una app · 7) precios en pesos · 8) cómo trabajamos y quiénes somos · 9) preguntas · 10) cierre.

**Servicio:** 1) la búsqueda en el título + precio + botones · 2) para quién es y para quién no · 3) qué incluye · 4) comparación con las otras opciones · 5) casos de ese servicio · 6) proceso y qué ponemos nosotros · 7) precio y garantía · 8) preguntas reales de ventas · 9) guías relacionadas y cierre.

**Guía:** respuesta corta en las primeras líneas, tabla de precios o pasos, ejemplo nuestro, preguntas, botón al servicio, autor y fecha.

## 8. Fuera del sitio

Para búsquedas locales Google mira [relevancia, distancia y qué tan conocido es el negocio](https://support.google.com/business/answer/7091?hl=es), y dice que más reseñas y buenas calificaciones ayudan.

1. **Google Business:** categoría, servicios con precio, fotos de proyectos y enlace a la página de cada servicio.
2. **Reseñas:** pedirlas a los 4 clientes ya y en cada entrega. Reales, sin dar nada a cambio.
3. **Menciones:** perfil en [Clutch Bogotá](https://clutch.co/co/web-designers/bogot%C3%A1) y directorios serios; crédito discreto en los sitios de clientes, con su permiso.
4. **Instagram:** cada guía se vuelve un carrusel que lleva a ella.

## 9. Fases

| # | Fase | Qué sale | Puerta |
|---|---|---|---|
| 1 | **Datos** | Lectura de Analytics y Search Console, lista final de palabras (sin volumen, D-211) | Sergio aprueba las palabras |
| 2 | **Oferta y posición** | Posición, precios en pesos, por qué nosotros, garantía (skill `alex-hormozi-pitch`) | Sergio y Andrés |
| 3 | **Estructura** | Páginas, direcciones, redirecciones y trabajo de cada sección | Sergio |
| 4 | **Textos** | Sección por sección, con versiones para elegir: Tienda virtual → Páginas web → Inicio → las demás | Sergio aprueba cada página |
| 5 | **Diseño** | Rediseño de las secciones que cambian, con `sistema-de-diseno.md` y 90 o más en velocidad | Sergio lo ve antes de publicar |
| 6 | **Contenido y reseñas** | 2 guías de precio primero; después 2 al mes. Google Business y reseñas arrancan desde la fase 1 | Revisión mensual |

Se publica por página, sin esperar a que esté todo. Posicionar en Google toma meses; mientras tanto, los primeros clientes salen de Meta, prospectos por WhatsApp y referidos, que llegan a estas mismas páginas mejoradas.

### Pendientes de diseño (fase 5, al final; Sergio, 22 dic, D-213)

- [x] **Botones sin íconos.** Se quitó el de WhatsApp en todas las páginas y en `/agendar`. ◻ Confirmar si la flecha de los botones también se va.
- [x] **Quitar la tarjeta de Ipol** de «Negocios que ya venden así» en Tienda virtual (`CasoAncho` en `components/v2/Servicio.tsx`): no va con el resto del diseño. La explicación queda en «Ver caso».
- [ ] **Poner a Ipol en el mismo bloque de video de Caravana**, con las flechas para pasar de un negocio a otro (`content/casos-exito.ts`; las flechas salen solas con 2 casos). ◻ Falta el video de Ipol, que tiene Sergio.
- [x] Páginas web (D-212) y Empresas (D-215), construidas en la rama; ◻ falta que Sergio las vea.
- [x] Inicio con el menú nuevo (D-212, D-217), construido en la rama; ◻ falta que Sergio lo vea.
- [ ] Las dos guías de precio (D-216).

## 10. Cómo sabremos que funciona (cada mes)

| Orden | Qué miramos | Hoy |
|---|---|---|
| 1 | Impresiones en búsquedas sin nuestro nombre | Casi solo «web development» (35 en 3 meses) |
| 2 | Clics en esas búsquedas | 0 visibles (Google oculta parte de las búsquedas) |
| 3 | Contactos: WhatsApp + citas confirmadas | Falta el dato |
| 4 | Clientes que llegaron por Google (origen en el panel) | Falta el dato |

Las metas con número se ponen al cerrar la fase 1, con datos.

## 11. Qué falta de Sergio y Andrés

- [x] Posición: A (D-209). Oferta y mensaje en `09-oferta-y-mensaje.md`
- [x] WhatsApp como primer botón (D-210). Andrés contesta el mismo día (D-212)
- [x] Precios en pesos (D-210), con IVA incluido (D-212)
- [ ] Analytics, últimos 90 días: canales, páginas y el evento `agendar_paso`
- [ ] (Opcional, no frena nada) Planificador de palabras clave de Google Ads. Sergio no tiene el dato: se ajusta con Search Console (D-211)
- [ ] Preguntas que más hacen los clientes antes de comprar (Andrés)
- [x] Search Console (24 dic 2026): sitemap reenviado e indexación pedida para Inicio, Tienda virtual, Páginas web y las 2 guías. Tienda virtual y las guías todavía no estaban en Google: la última lectura del sitemap era del 18 dic, antes de publicarlas
- [ ] Pedir indexación de `/paginas-web-empresas` y `/sistemas-a-medida`, y revisar todas hacia el 7 ene 2027
- [ ] Reseñas de Ipol y Caravana (Danrodedm ya dejó la suya en Google, 24 dic 2026; textos en `11-google-business.md`)
