# 03 — Sistema de diseño del panel

| Estado | Versión | Última actualización | Aprueba |
|---|---|---|---|
| Aprobado | 0.6 | 23 dic 2026 | Sergio |

El panel usa **el mismo sistema que el sitio**: la fuente única es [`docs/sistema-de-diseno.md`](../sistema-de-diseno.md) (v2.6, D-226). Aquí solo va cómo se aplica en el panel y lo que es propio de él (modo claro, marco, gráficos).

> Las piezas comunes (botón principal, tarjetas, destacada) están **copiadas** en `app/globals.css` y `styles/panel.src.css` porque el CSS del panel se compila aparte (D-135): si cambias una, cambia la otra.

---

## 1. Color y temas

El panel tiene **dos temas**: **oscuro** (por defecto) y **claro**. Se cambia con el **interruptor de sol y luna** de la barra de arriba, **al lado de la campana** (D-152; `components/panel/InterruptorTema.tsx`, `role="switch"`, perilla que se desliza con `transform`). Se guarda un año en la cookie `pn-tema`, y el servidor pone el tema en `data-tema` de `.pn-root`, así que no hay destello al abrir (`lib/panel/tema.ts`, `app/(panel)/panel/layout.tsx`). **El acceso (login y doble factor) va siempre en oscuro.**

| Capa | Token / clase | Oscuro | Claro |
|---|---|---|---|
| Marco y barra lateral | `noche` | `#020104` | `#ECEDE7` |
| Zona de contenido | `canvas` | `#08080A` | `#F5F5F1` |
| Tarjeta (`.v2-card`) | `--pn-tarjeta*` | **translúcida**: blanco del 6 % al 2 %, borde blanco 10 %, sin sombra | blanca, borde tinta 12 % y sombra suave |
| Tarjeta destacada (`.v2-glass`) | — | **lima liso** con texto tinta (una por vista) | igual |
| Recuadro interno (`.pn-interno`) | `--pn-interno` | blanco 4,5 %, sin borde | gris `#EFEFE9`, sin borde |
| Tabla (`.pn-tabla`) | `--pn-tabla*` | marco `#17171A`, cuerpo `#0A0A0C` | marco gris claro, cuerpo blanco |
| Píldora (`.pn-pildora`) | `--pn-pildora*` | negra, borde blanco 24 %, texto gris | blanca, borde tinta 13 %, texto gris |
| Opción elegida (`.pn-pildora-activa`) | — | **lima sólido** con texto tinta | igual |
| Botón principal (`.pn-primario`) | — | **lima** con texto tinta | igual |
| Botón secundario (`.pn-secundario`) | — | superficie con borde fino | igual (blanca) |
| Menú elegido y cuenta (`.pn-selector`, `.pn-negro`) | — | **lima con texto tinta** (D-167) | negro con ícono lima |
| Aviso (`.pn-aviso`) | — | **blanco con letras negras** (D-168) | negro con letras blancas |
| Semáforo (`verde`, `ambar`, `alerta`) | `--pn-verde`, `--pn-ambar`, `--pn-alerta*` | `#4ADE80` · `#FFC76B` · `#FF9BB0` | `#115E30` · `#80490C` · `#BE123C` |
| Superficies sólidas | `surface-1/2/3` | `#0B0B0D` · `#121215` · `#19191D` | `#FFF` · `#EFEFE9` · `#FFF` |
| Texto principal / secundario / notas | `white` / `fog` / `fog-dim` | `#F3F3F5` / `#ABABB2` / `#8E8E96` | `#03010B` / `#52505C` / `#686572` |
| Cifras grandes | `.pn-cifra` | lima `#B6FF00` | tinta `#03010B` |
| Dato (sube, completado, nuevo) | `dato` · `lime` | lima `#B6FF00` | **morado**: texto `#6D45F0`, relleno `#9B7BFF` (D-151) |
| Serie de gráficos | `--pn-serie` | morado `#7D53FF` | igual |

Reglas:
- **Todos los colores que cambian con el tema son variables** (canales RGB en `styles/panel.src.css`, bloque "Temas del panel"), y `tailwind.panel.config.ts` los usa. Por eso `text-white`, `bg-white/5` y `border-white/10` se vuelven tinta en claro. **Nunca escribir colores fijos** (`text-[#…]`, `rgba(255,255,255,…)`) en un componente del panel: usar los tokens o `rgb(var(--pn-…))` en SVG y estilos en línea. Fijos en los dos temas: solo **lima** e **ink**.
- **Lima para actuar, elegir y destacar:** botón principal, opción elegida, tarjeta destacada, contadores. **Morado para datos y gráficas.** Nunca botones morados ni bloques morados con texto blanco.
- **Un solo estilo por componente**, en los dos modos. Lo que se toca es píldora.
- **Botones, enlaces, pestañas y títulos: solo texto** (D-226). El ícono va donde no hay texto que lo diga: menú, botones de un solo ícono (campana, borrar, cerrar, anterior y siguiente), casillas, buscar y errores. **Phosphor `light`** desde `components/panel/iconos.tsx`.
- Sin luces, degradados, brillos, sombras de color, vidrio ni humo.
- Rojo/rosa solo para malas noticias. Nunca como decoración.


## 2. Tipografía

**Albert Sans, pesos 400 y 500**, la misma del sitio (la carga `app/layout.tsx`). Tamaños en `docs/sistema-de-diseno.md` §3.2: título del módulo `text-v2-h2`, cifras `text-v2-cifra`, títulos de hoja y proyecto `text-v2-h3`, y `text-base`, `text-sm` y `text-xs` para lo demás. Nada de tamaños sueltos (`text-[…]`), negritas, cursivas ni mayúsculas separadas.

Los campos de formulario van a **16 px en celular** (iOS no hace zoom) y 14 px desde 640 px.

## 3. Marco (D-136)

**Escritorio (≥ 1024 px):** barra lateral fija de 248 px a la izquierda y el contenido en una zona más clara (`canvas`) con las esquinas de 28 px y 12 px de aire alrededor.

- **Barra lateral:** logo · grupo **Menú** (Resumen, Clientes, Proyectos, Finanzas solo agencia) · grupo **General** (Configuración: Ajustes del sitio, Equipo y Notificaciones) · **tarjeta de la cuenta** abajo (inicial, nombre, correo; abre hacia arriba: ver mi página, escribirle a Arata San —solo clientes—, salir). **Opción elegida del menú y cuenta (D-167):** en oscuro van en el **lima de las pestañas** (como `.pn-pildora-activa`: lima liso, texto e ícono en tinta; el contador de la opción elegida pasa a tinta con número lima); en claro siguen **negras** con texto blanco (`.pn-selector`, `.pn-negro` en `styles/panel.src.css`). **Avisos (`.pn-aviso`, D-168):** la franja de "panel de ejemplo" y los avisos de solo lectura o sin datos van **al revés del fondo**: en oscuro, **blancos con letras negras**; en claro, negros con letras blancas.
- **Selector que se desliza** detrás de la opción activa (solo `transform`, respeta movimiento reducido) en píldora: **negra con ícono lima en claro, lima con texto tinta en oscuro** (D-167). La cuenta va igual (`.pn-negro`). Los contadores de lo que falta atender son lima.
- **Barra superior del contenido** (pegajosa): negocio + "Panel" a la izquierda y, a la derecha, el **interruptor de modo claro/oscuro** y la campana (D-152). El vidrio de la barra va en una capa de fondo aparte: si la barra tuviera `backdrop-filter`, la ventana de notificaciones (`position: fixed` en celular) quedaría atrapada en ella.

**Celular:** barra arriba (logo, campana, cuenta) + 5 pestañas abajo; la activa lleva una raya lima arriba y un punto lima si hay algo por atender.

| | Celular | Escritorio (≥ 1024 px) |
|---|---|---|
| Navegación | Pestañas abajo (64 px + zona segura), barra superior de 56 px | Barra lateral fija de 248 px |
| Márgenes del contenido | 16 px | 40 px |
| Ancho máximo del contenido | — | 1280 px |
| Espacio abajo | 112 px (para no tapar con las pestañas) | 48 px |

### Acceso (login y doble factor)
Tarjeta dividida de hasta 1040 px, **siempre en oscuro**: a la izquierda, la imagen fija del fondo de la portada del sitio con el logo y una frase; a la derecha, el formulario. En celular la imagen queda arriba, más baja. Sin animación (D-226; antes, una esfera de luz). `components/panel/acceso/EscenaAcceso.tsx`, `public/panel/acceso-{pc,cel}.webp`.

> Todo archivo público del panel va en `public/panel/` **y** en la lista de `proxy.ts`; si no, sin sesión se redirige al acceso.

## 4. Componentes (`components/panel/`)

| Componente | Archivo | Uso |
|---|---|---|
| `PanelShell` | `PanelShell.tsx` | Marco: barra lateral, barra superior, pestañas, franja de demo |
| `PanelPage`, `PanelHeader` | `ui.tsx` | Contenedor y encabezado (h1 + bajada + acción) de cada módulo |
| `Tarjeta` | `ui.tsx` | Caja base (`v2-card`), título, bajada y acción. La prop `icono` ya no pinta nada (D-149) |
| `TablaPanel` | `ui.tsx` | Tabla con franja (título y dato corto) y cuerpo; en celular se desliza de lado (D-226) |
| `Delta` | `ui.tsx` | Variación vs. periodo anterior: el signo y el color, sin flecha |
| `Pill` | `ui.tsx` | Estado en píldora con **semáforo (D-155)**: `verde`, `verdeFuerte`, `ambar`, `alerta` (rojo); `neutro`/`morado` = `.pn-pildora` (gris); `lima` quedó como alias de `verde`. Clientes: Nuevo ámbar, Activo verde, Recurrente verde fuerte, Inactivo rojo. Etiquetas que no son estado ("Tú", "Proyecto en curso") van en gris. Filtros y pestañas: `.pn-pildora` y la elegida `.pn-pildora-activa` (lima) |
| `IconoMarca` | `IconosMarca.tsx` | Íconos SVG propios en grises (capas, tienda, sistema), copia de los del sitio. Solo en las tarjetas de proyecto de Arata, según el servicio (`iconoDeServicio()`); si el servicio no encaja, no se pinta nada (D-153) |
| `Segmentado` | `Resumen.tsx` | Selector (periodo, métrica, pestañas); en celular se desliza de lado. `role="radiogroup"` |
| `Hoja` | `Clientes.tsx` | Panel lateral en escritorio / hoja desde abajo en celular. Escape y clic afuera cierran, bloquea el scroll, devuelve el foco |
| Campos | clase `.pn-input` | 44 px de alto, borde fino, foco lima (morado en claro) con halo |
| Botón principal | clase `.pn-primario` | **Lima con texto tinta**, píldora. Se combina con `h-11 rounded-full px-5 text-sm font-medium` |
| Botón secundario | clase `.pn-secundario` | Superficie con borde fino, píldora |
| Aviso, recuadro interno | `.pn-aviso`, `.pn-interno` | Aviso al revés del fondo (D-168); recuadro interno un tono más claro, sin borde (notas, formularios) |
| Íconos | `iconos.tsx` | Phosphor `light` con los nombres que usaba Lucide (D-149). Solo los que se usan |

La primera cifra del Resumen (Ventas) usa `v2-glass`, que dentro del panel es la **tarjeta destacada en lima liso** con texto tinta (una por vista). Las demás, `v2-card`.

## 5. Gráficos (`components/panel/graficos.tsx`)

SVG propio, **sin librerías**. **La serie va en morado** (`--pn-serie`, `#7D53FF`) en los dos modos; el lima marca el dato a mirar (en claro, el dato va en morado más oscuro).

| Gráfico | Dónde | Detalles |
|---|---|---|
| `GraficoArea` | Cómo van las ventas | Curva suave en morado, relleno que se desvanece, rejilla punteada al 6 %, eje Y con techo "bonito", punto lima en el último dato, tooltip al tocar/pasar |
| `Sparkline` | Cifras principales | Línea mínima, sin ejes |
| `Anillo` | Clientes que compran | Arco con punta redondeada y punto en la punta, número XL centrado |
| `Embudo` | Clientes que compran | Barras de 36 px que se acortan; "X % pasa" entre pasos; último paso lima |
| `BarrasHorizontales` | Fuentes, productos | Barra de 8 px con punta redonda; primera en lima |
| `BarrasVerticales` | Instagram | Columnas con punta redonda; última semana en lima; valor al pasar |

Todos se dibujan al entrar en vista con `onInView` (`lib/inview.ts`) y llevan `role="img"` + `aria-label` o `aria-hidden` si el dato ya está en texto al lado.

## 6. Movimiento

- Solo `transform`, `opacity` y el trazo del SVG (`stroke-dashoffset`). Clases `.pn-fade`, `.pn-trazo`, `.pn-barra`, `.pn-columna`, `.pn-hoja` en `globals.css`.
- Hojas: suben desde abajo en celular, entran desde la derecha en escritorio (0,35 s).
- Con `prefers-reduced-motion`: todo aparece ya dibujado, sin transiciones.

## 7. Palabras del panel

Reglas de CLAUDE.md §2 + estas, porque el cliente no es técnico:

| No usar | Usar |
|---|---|
| Conversión / tasa de conversión | **Clientes que compran** ("de cada 100 visitas, X compran") |
| Sesiones / tráfico | Visitas |
| Impresiones / views | Visualizaciones |
| Reach | Cuentas alcanzadas |
| Engagement | Interacciones |
| Leads | Clientes / personas interesadas |
| SEO / meta title / meta description | "Cómo sale en Google": título y descripción |
| Hero | Portada |
| CTA | Botón |
| Dashboard | Resumen |
| Kanban / backlog | Proyectos / Por hacer |
| Churn / inactivo | Inactivo ("no ha vuelto a comprar") |

Tono: tú, frases cortas, sin signos de admiración de más. Los mensajes de error dicen qué hacer ("Revisa el teléfono: debe tener al menos 7 números"), no qué salió mal.

## 8. Accesibilidad

- Áreas táctiles de 44 px mínimo (botones, campos, casillas de tareas).
- Foco visible lima en todo (regla global) y halo lima en campos (morado en claro).
- Todo lo que se hace arrastrando se puede hacer con botones (flechas en proyectos).
- Selectores con `role="radiogroup"/"radio"`, interruptor con `role="switch"`, casillas con `role="checkbox"`, pestañas con `role="tab"`.
- Contraste AA o más en los **dos temas**: textos en `white`, `fog` o `fog-dim`; en claro el dato pasa a morado (`#6D45F0`, 5,6:1; rellenos `#9B7BFF` con texto ink, 6,4:1).
