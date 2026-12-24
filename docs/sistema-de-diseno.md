# Sistema de diseño de Arata San

| Estado | Versión | Última actualización | Aprueba |
|---|---|---|---|
| Vigente (hasta D-239) | 2.7 | 24 dic 2026 | Sergio |

**Es la fuente única para todos los productos de Arata San**: el sitio (aratasan.com) y el panel (`panel.aratasan.com`). Todo producto nuevo arranca de aquí. Este documento dice **solo lo que está vigente**; las decisiones reemplazadas están en [`decisiones-archivo.md`](decisiones-archivo.md).

- Vistas previas de cada componente, colores en los dos modos y logos: artefacto **«Arata San»** (https://claude.ai/artifact/GtT3zLjfseXgTcjeRkeyih).
- Cómo se aplica en cada producto: sitio en [`blueprint/04-sistema-de-diseno.md`](blueprint/04-sistema-de-diseno.md), panel en [`panel-cliente/03-sistema-de-diseno.md`](panel-cliente/03-sistema-de-diseno.md).

---

## 1. La idea

Limpio, premium y hecho a mano. **Un solo estilo por componente, el mismo en el sitio y en el panel** (D-226).

| | Sitio (D-220 a D-224) | Panel (D-226) |
|---|---|---|
| Para qué | Que un negocio confíe y escriba | Que el equipo trabaje rápido |
| Se apoya en | Letra grande, fotos, transparencias y movimiento con el scroll | Cifras, listas y estados |
| Modo | Solo oscuro | Oscuro y claro |
| Letra | Albert Sans, seis tamaños | Albert Sans, una escala más compacta (§3.2) |
| Tarjetas | Translúcidas | Translúcidas en oscuro, blancas en claro |
| Referencias | Akila, Obsydiq, Morse, Dot Studio, Sizzle | El sitio; Kept para el modo claro |

En el panel, por modo solo cambian el fondo, el texto y los bordes. Hay **tres excepciones** que pidió Sergio para su modo oscuro:

- El menú elegido y la cuenta van en lima (D-167).
- Los avisos van al revés del fondo (D-168).
- Las cifras grandes van en lima (D-162).

**Regla de color:**

| Color | Para qué |
|---|---|
| **Lima** | Actuar, elegir y destacar |
| **Morado** | Datos y gráficas del panel. En el sitio, solo dentro del fondo de la portada |
| **Blanco, grises y negro** | Todo lo demás |

**No se usa:**

- Dos estilos para el mismo componente.
- Botones morados.
- Bloques morados con texto blanco.
- Tarjetas blancas sobre oscuro, salvo un cuadro del bento (D-224) y los datos cortos que van sobre una foto (D-222).
- Tarjetas con humo.
- Luces moradas.
- Cuadrícula de fondo.
- Cuadritos con ícono en cada tarjeta.
- Íconos de Lucide.
- Grano, brillos que recorren los botones y sombras de color. Vidrio borroso solo en lo que flota sobre una foto (D-221).
- En los dos productos (D-220, D-226; la única excepción de fondo es la portada del Inicio y el acceso del panel, §5): luces o brillos detrás de títulos, pasos y tarjetas; palabra en cursiva o de otro color en un título; etiqueta en píldora encima del título; punto que titila; tarjeta dentro de tarjeta; `01`, `02`… en listas que no son pasos; flechas en botones y enlaces; cifras inventadas en gráficas de ejemplo; fotos en las portadas (D-223); nuestra columna de la tabla en lima (D-223).
- Naranja.

---

## 2. Color

### 2.1 Marca

| Token | Valor | Uso |
|---|---|---|
| `lime` (lima) | `#B6FF00` | Botón principal y opción elegida (con texto `ink`), tarjeta destacada (lisa), ícono del menú elegido, contadores, interruptores encendidos, cifras en oscuro. **Nunca como texto sobre blanco** |
| `brand` (morado) | `#7D53FF` | Gráficas del panel (barras, líneas, anillos) y el dato en claro (`#6D45F0`). En el sitio solo en el degradado del fondo de la portada. **No va en botones** |
| `ink` (tinta) | `#03010B` | Texto sobre lima; menú elegido y cuenta en claro; avisos en claro |

### 2.2 Oscuro (sitio y panel)

| Token | Valor | Uso |
|---|---|---|
| `noche` | `#020104` | Fondo de página |
| `canvas` | `#08080A` | Zona de contenido del panel |
| Tarjeta | Blanco translúcido, del 6 % arriba al 2 % abajo, con borde al 10 % (D-221, D-226) | `.v2-card` (sitio y panel) |
| `surface-1/2/3` | `#0B0B0D` · `#121215` · `#19191D` | Menús, ventanas, botón secundario |
| Texto | `white` `#F3F3F5` · `fog` `#ABABB2` · `fog-dim` `#8E8E96` | AA en todos. Grises **neutros**, nunca con tinte morado |
| Semáforo | ámbar `#FFC76B` · verde `#4ADE80` · rojo `#FF9BB0` | Estados |

### 2.3 Claro (solo panel)

| Token | Valor | Uso |
|---|---|---|
| `noche` | `#ECEDE7` | Marco y barra lateral (gris cálido) |
| `canvas` | `#F5F5F1` | Zona de contenido |
| Tarjeta | blanca lisa, borde tinta al 12 %, sombra suave | |
| `surface-2` | `#EFEFE9` | Recuadros internos |
| Texto | `ink` · `#52505C` · `#686572` | 20:1 · 7,8:1 · 5,6:1 sobre blanco |
| Dato | morado `#6D45F0` (5,6:1) | El lima no se lee sobre blanco |
| Semáforo | ámbar `#A16207` · verde `#15803D` · rojo `#BE123C` | Estados |

**Cómo lo hace el código (panel):** los colores que cambian con el modo son variables CSS de `[data-tema]` en `styles/panel.src.css`, que lee `tailwind.panel.config.ts`. Así `text-white`, `bg-white/5` y `border-white/10` se vuelven tinta en claro. **Nunca colores fijos en componentes del panel**, salvo lima y tinta, que son iguales en los dos modos.

---

## 3. Tipografía

### 3.1 Sitio (D-220)

**Una sola letra: Albert Sans** (OFL), con **dos pesos**: 400 para leer y 500 para títulos, botones y enlaces. Un archivo de 11 KB recortado al español (`app/fonts/albert-sans-wght-400-500.woff2`). La jerarquía sale del tamaño y del espacio, nunca de la negrita, la cursiva ni el color.

**Seis tamaños y ninguno más** (`tailwind.config.ts`; el interlineado, el espaciado y el peso ya van con el tamaño):

| Clase | Celular → computador | Para qué |
|---|---|---|
| `text-v2-hero` | 40 → 72 px | Título de la página (uno solo) y el precio de cada servicio |
| `text-v2-h2` | 30 → 48 px | Título de cada sección y cifras grandes |
| `text-v2-h3` | 20 → 24 px | Título de tarjeta, paso o punto de una lista |
| `text-v2-lead` | 17 → 20 px | Entrada de la página o de la sección, preguntas |
| `text-base` | 16 px | Todo párrafo y lista |
| `text-sm` | 14 px | Notas, etiquetas de gráficas y pie |

Reglas:

- Títulos y párrafos en frases normales: sin mayúsculas sostenidas ni letras separadas.
- Un título, un solo color y un solo estilo.
- **Sin etiqueta encima del título.** El nombre del servicio va como primera frase de la entrada, en blanco (`Entrada` en `primitives.tsx`).
- Párrafos de máximo 60 caracteres de ancho, en gris `fog`.
- Al agregar un tamaño propio hay que declararlo también en `lib/utils.ts`; si no, `cn()` lo borra.

### 3.2 Panel (D-226)

La misma letra y los mismos dos pesos, con tamaños más pequeños porque hay más datos por pantalla (`tailwind.panel.config.ts`):

| Clase | Celular → computador | Para qué |
|---|---|---|
| `text-v2-h2` | 28 → 40 px | Título del módulo (uno solo) |
| `text-v2-cifra` | 26 → 34 px | Cifras grandes |
| `text-v2-h3` | 19 → 22 px | Título de una hoja, de una sección o de un proyecto |
| `text-base` | 16 px | Título de tarjeta, bajada del módulo y campos en celular |
| `text-sm` | 14 px | Texto, listas, botones y campos en computador |
| `text-xs` | 13 px | Notas, etiquetas, encabezados de tabla y píldoras |
| `text-barra` | 11 px | Solo las pestañas de abajo en celular |

Todas las letras van auto-hospedadas con `next/font/local`. Los campos de formulario van a 16 px en celular (iOS no hace zoom).

---

## 4. Componentes

**Forma:** todo lo que se toca es **píldora**. Campos 12 px, tarjetas 20 px, fotos y pantallas 12 px, filas y avisos flotantes 10 px, lienzo del panel 28 px. Alto mínimo 40 px (44 px el botón principal).

| Componente | Cómo es | Sitio | Panel |
|---|---|---|---|
| **Botón principal** | Píldora **lima con texto tinta**. Dentro de una tarjeta lima, **negro** con texto blanco. Uno por vista. **Solo texto, sin íconos** (D-213) | `Button` / `.v2-primario` | `.pn-primario`, `BotonPrincipal` |
| **Botón secundario** | Píldora de superficie con borde fino: oscura en oscuro, blanca en claro | `variant="secondary"` | `.pn-secundario`, `BotonSecundario` |
| Botón de texto | Texto subrayado, sin flecha | `variant="ghost"` | enlaces |
| **Opción elegida** (selector 7/30/90 días, filtros, pestañas, opciones del formulario, interruptor) | **Lima sólido** con texto tinta | `BookingFlow`, cookies | `.pn-pildora-activa`, `Segmentado` |
| **Tarjeta** | **Translúcida** en oscuro, blanca en claro. Siempre con borde fino | `.v2-card`, `.v2-glass` | `.v2-card` |
| **Tarjeta destacada** | **Lima liso** con texto tinta. Una o dos por vista | `.v2-destacada` (paquete recomendado, precio de cada servicio) | `.v2-glass` (la cifra principal) |
| **Píldora / etiqueta** | Oscuro: negra con borde; claro: blanca con borde | `.v2-pildora` («Recomendado») | `.pn-pildora`, `Pill tono="neutro"` |
| **Estado** (semáforo) | **Ámbar** lo que pide atención (nuevo, por aceptar, por confirmar, en espera, hoy); **verde** lo que va bien (activo, cerrado, ya es cliente); **rojo** solo lo que salió mal (inactivo, tarde, plazo vencido, canceló). Siempre con palabra | — | `Pill` |
| **Menú elegido** | Píldora que se desliza. Claro: **negra** con borde, texto blanco e ícono lima. Oscuro: **lima** con texto tinta (D-167) | menú en píldora del encabezado | `.pn-selector`, `.pn-nav-on` |
| **Cuenta** | Igual que el menú elegido | — | `.pn-negro` |
| **Contador** | Píldora lima con el número en tinta | — | menú lateral (Clientes) |
| **Aviso** | **Al revés del fondo**: en claro negro con letras blancas, en oscuro blanco con letras negras (D-168) | — | `.pn-aviso` |
| **Inicial de una persona** | Círculo negro con la letra en lima | — | Interesados |
| **Recuadro interno** | Un tono más claro que la tarjeta, 12 px, **sin borde**, para no ver una tarjeta dentro de otra (formularios, notas, datos cortos) | — | `.pn-interno` |
| **Título de sección con número** | Punto (`dato`, o ámbar si hay que atender) + título + número en píldora | — | Interesados |
| **Cifras grandes** | Panel: **lima** en oscuro, tinta en claro. Sitio: blanco; lima solo en datos cortos | precios, cifras | `.pn-cifra` |
| **Tabla** | Marco gris `#17171A` de 20 px con franja (título a la izquierda, dato corto a la derecha) y cuerpo negro `#0A0A0C` de 15 px; filas con líneas muy finas; **nuestra columna va apenas más clara (blanco al 4,5 %) con el texto en blanco**, sin lima (en celular, nuestro renglón; D-223). En celular cada fila se abre en bloque (D-221) | `.v2-tabla`, `.v2-tabla-franja`, `.v2-tabla-cuerpo`, `.v2-ficha` | `TablaPanel`, `.pn-tabla`, `.pn-tabla-cuerpo` (en celular se desliza de lado) |
| **Carrusel de tarjetas** | Dos líneas que avanzan despacio en sentido contrario, sin fin. Foto a sangre, pieza de vidrio arriba, título y texto abajo; dos anchos (20 y 30 rem; 17 y 21 en celular). Se mueve con el dedo, arrastrando, con el teclado o con dos flechas en computador, que aquí sí llevan ícono porque no tienen texto. Se detiene al pasar por encima: borde lima y la foto se acerca un 7 %; en celular lo hace la tarjeta que pasa por el centro (D-222). Las tarjetas entran y salen difuminadas en los bordes (D-223) | `components/v2/Tarjetas.tsx`, `Carrusel.tsx` | — |
| **Lista con foto** | Se toca un punto: línea de abajo lima de 2 px que se dibuja de izquierda a derecha, y la foto cambia. Sobre la foto, un aviso de vidrio arriba y un dato en tarjeta blanca abajo; debajo, «Fotos y datos de ejemplo» (D-222) | `components/v2/PuntosInteractivos.tsx`, `content/escenas.ts` | — |
| **Datos de portada** | Una tarjeta de vidrio debajo de los botones: línea de avance blanca arriba, dos flechas, `01/04`, dato y explicación. Pasa sola cada 5 s; se detiene con el mouse encima y para siempre al usar las flechas (D-223) | `DatosPortada` | — |
| **Equipo** | Nombres grandes en filas con línea fina y el cargo a la derecha. Al pasar el mouse, el nombre se pone lima, los demás se apagan y sale la foto inclinada sobre una hoja lima, siguiendo el cursor. En celular la foto va fija. Solo fotos reales (D-223) | `components/v2/Equipo.tsx` | — |
| **Ejemplo que se edita** | Página de ejemplo, panel de vidrio y visitas en tarjeta blanca; escribir el título o tocar una foto cambia la página. Siempre con la palabra «Ejemplo» (D-223) | `components/v2/EditorEjemplo.tsx` | — |
| **Entrada con el scroll** | Cada pieza aparece poco a poco mientras se baja y se devuelve al subir; en grupo, escalonadas. Sin JavaScript. Una sección con `Reveal` adentro usa `overflow-clip`, nunca `overflow-hidden` (D-223) | `components/Reveal.tsx`, `.v2-escalera` | — |
| **Título de sección** | Se despliega letra por letra al llegar (45 ms entre letras, un segundo como máximo). El `h1` no se anima. Todo `h2` va con este componente (D-222) | `components/v2/Titulo.tsx` | — |
| **Gráfico** | ActivityRibbon: curva y punto en lima sobre líneas punteadas, número grande que rueda. Datos inventados siempre con la palabra «Ejemplo» (D-222) | `components/ui/activity-ribbon.tsx` | — |
| **Vidrio** | Oscuro al 50 % con desenfoque de 16 px y borde al 18 %. Solo sobre una foto o una pantalla | `.v2-vidrio` | — |
| **Fotos** | Un solo estilo: documental, luz cálida, sombras profundas, sin caras, textos ni marcas. Las hechas con IA solo ambientan: nunca se presentan como cliente, equipo o testimonio (D-221). Antes de publicarlas se revisan en grande manos, pantallas, objetos (D-225), hacia dónde mira cada persona y cómo le queda la ropa por detrás (D-239) | `public/tarjetas/` (carrusel), `public/escenas/` (listas), `public/bento/`, `public/equipo/` (reales) | — |
| **Tarjeta de enlace** | «Sigue por aquí» en las guías: foto de lo que se recomienda a todo el tamaño y, abajo, un panel de vidrio al 64 % con el **título en lima** y una línea de texto. Toda la tarjeta es el enlace, sin botón. En los casos, la foto es la tienda real (D-237) | `MasGuia` en `components/v2/Guia.tsx`, fotos en `content/tarjetas.ts` (`fotosEnlaces`) | — |
| **Bento con foto** | «Es para ti si…»: foto a la izquierda y cuatro cuadros a la derecha, en dos columnas. Uno lima y uno blanco en diagonal; los otros dos, `.v2-card`. Cada cuadro: raya corta de 28 × 3 px arriba (tinta sobre lima y blanco, lima sobre oscuro) y la frase abajo en `text-v2-lead`. Sin números, íconos ni cifras. En celular la foto va arriba y los cuadros de a dos; por debajo de 380 px, de a uno (D-224) | `ForWhoSection` en `ServiceSections.tsx`, fotos en `public/bento/` | — |
| Lista | Título y texto separados por **líneas finas**, sin tarjetas ni números (D-220). Los números solo van en pasos | Lo que resuelve la tienda, pasos, preguntas | Clientes, notificaciones, historial, pasos |
| Pantalla de un trabajo | La captura sola, con esquina de 12 px. Sin marco de tarjeta ni inclinación | `.v2-frame` | — |
| Íconos | **Phosphor** `light`, solo donde no hay texto que lo diga: menú del panel, botones de un solo ícono, casillas, buscar y errores. **Nunca junto al texto de un botón** (D-213, D-226) | `components/v2/iconos.tsx` | `components/panel/iconos.tsx` |
| Íconos de marca | SVG propio en grises, solo en algunas tarjetas | `IconosMarca.tsx` (paquetes); chulos de lo que incluye en círculo lima (D-176) | `IconosMarca.tsx` (tarjetas de proyecto) |
| Campo | 44 px, radio 12 px, borde fino, foco con halo | `BookingFlow` | `.pn-input` |
| Logo | Sitio: marca lima y texto blanco. Panel: **de un solo color** (blanco en oscuro, tinta en claro), 24 px | `Logo` | `LogoPanel` |

### 4.1 Cómo se arma una página del sitio

| Página | Orden |
|---|---|
| Inicio | Portada con fondo animado y tarjeta de datos → cifras → trabajos → problema (lista con foto) → servicios → portafolio → casos → un solo equipo (lista con foto) → equipo → precios → pasos → preguntas → cierre |
| Páginas web | Portada con tarjeta de datos → trabajos → bento con foto → carrusel → adicional con ejemplo que se edita → tabla → casos → pasos → precio → preguntas → cierre |
| Páginas web para empresas | Igual a Páginas web, sin el adicional |
| Tienda virtual | Portada con tarjeta de datos → tienda y pedido → problema (lista con foto) → carrusel → tabla → casos → pasos → precio → preguntas → cierre |
| Aplicaciones | Portada con tarjeta de datos → trabajos → carrusel → casos → pasos → preguntas → cierre |

- **Portada del Inicio:** título centrado arriba, el fondo se ve en el centro y abajo van el párrafo a la izquierda y los botones con la tarjeta de datos a la derecha. Sin fotos (D-223).
- **Fotos y dibujos en equilibrio:** dos secciones seguidas no usan el mismo recurso.
- **Una foto no se repite** en la misma página.

Las piezas que existen en los dos productos están **copiadas, no compartidas**: el panel no importa piezas del sitio (D-115, D-135). Si se cambia una pieza común, se cambia en los dos lados.

---

## 5. Fondo

| | Sitio | Panel |
|---|---|---|
| Fondo | `#020104` liso (D-220). Única excepción: «Gradient Blinds» en la portada del Inicio (`FondoPortada`), que se carga después de la página y lleva sombra detrás de los textos; sin tarjeta gráfica, imagen fija (D-223) | `noche` + `canvas` |
| Luces | No | No. El acceso lleva la imagen fija del fondo de la portada (D-226) |

---

## 6. Gráficos

**Sitio:** curva y punto en lima sobre líneas punteadas (`ActivityRibbon`); si el dato no es real, lleva la palabra «Ejemplo» y no promete resultados.

**Panel:**

- SVG propio, sin librerías.
- La serie va en **morado** en los dos modos; las barras apagadas, al 9 %. Sin halos ni sombras.
- El dato que hay que mirar (último punto, primer lugar) va en `dato`: lima en oscuro, morado en claro.
- Para las categorías (personas en el reparto) hay una paleta fija.
- Se dibujan al entrar en vista y respetan el movimiento reducido.

---

## 7. Movimiento

- Solo se anima `transform` y `opacity`. Excepciones: colores de borde y texto al tocar o pasar el mouse.
- **Siempre** se respeta `prefers-reduced-motion`.
- El título principal (LCP) no se anima.
- Los detalles arrancan después de abrir la página.
- Lo que se mueve solo (carrusel, tarjeta de datos) se detiene con el mouse encima, con el foco del teclado o al usarlo.

| Movimiento del sitio | Dónde | Cómo |
|---|---|---|
| Entrada con el scroll | Todas las secciones | CSS `animation-timeline: view()`; de ida y vuelta. En Firefox entra una sola vez (D-223) |
| Título que se despliega | Todo `h2` | FoldText, con `gsap`, que se pide al acercarse al primero (D-222) |
| Carrusel en dos líneas | «Lo que incluye» | Sentidos contrarios; se arrastra o se mueve con el dedo (D-222) |
| Fondo de la portada | Inicio | «Gradient Blinds» en WebGL: `#B6FF00` y `#7D53FF`, ángulo 20, 16 franjas (D-223) |
| Foto que sigue el cursor | Equipo | Solo con mouse (D-223) |

---

## 8. Velocidad (reglas que nacieron de medir)

- Texturas o ruido: en `<canvas>` pintado después de abrir, **nunca** un SVG con `feTurbulence` como fondo.
- Fondos fijos de página completa **sin `mask-image`**.
- Imágenes grandes que se mueven: en `<canvas>` (no cuentan para el LCP).
- Íconos: la versión SSR de Phosphor, importada por nombre.
- Imágenes: `sizes` con el ancho real y carruseles que montan solo la imagen que se ve (D-157).
- Fuentes: una variable por familia, recortada al español y precargada (D-156, D-158). Nunca un archivo por peso.
- Fondos en WebGL: se piden después de `load`, a resolución 1 en celular, se detienen al salir de pantalla y, sin tarjeta gráfica, van en imagen fija (D-223). Dibujarlos con el procesador bajó el Inicio de 96 a 81.
- Fotos de ambiente: WebP de máximo 1.400 px de ancho y por debajo de 200 KB; `next/image` entrega el tamaño de cada pantalla.
- Meta: PageSpeed móvil ≥ 90 en la URL publicada. Más reglas en [`blueprint/04-sistema-de-diseno.md`](blueprint/04-sistema-de-diseno.md) §12.

---

## 9. Cómo aplicarlo a un producto nuevo

1. **Colores:** copiar los tokens de §2 y, si lleva modo claro, las variables `[data-tema]` de `styles/panel.src.css`.
2. **Botones:** principal lima con texto tinta (`.pn-primario`) y secundario con borde. Opción elegida en lima sólido.
3. **Tarjetas:** con borde fino translúcido; la destacada, en lima liso.
4. **Tipografía:** Albert Sans con los seis tamaños de §3.1 (páginas) o la escala de §3.2 (herramientas).
5. **Íconos:** un `iconos.tsx` con Phosphor `light`, solo los que cumplen una función.
6. **Revisar contra §1:** un solo estilo por componente y nada de la lista de «no se usa».
7. **Medir:** PageSpeed ≥ 90 y contraste AA en los dos modos.
8. **Anotar** en `docs/decisiones.md` toda excepción.

---

## 10. Carruseles de Instagram (D-238)

El mismo sistema del sitio, a 1080 × 1350 px. Base: `scripts/carrusel-excel.cjs`.

| Pieza | Regla |
|---|---|
| Fondo | `#020104` liso; una lámina puede ir en lima liso con texto tinta. **Nunca morado** |
| Letra | Albert Sans 400 y 500. Portada 92 a 148 px, título 84, listas 40 a 46, texto 33 a 48. La cifra de portada, 172 |
| Margen | 80 px a los lados; el logo abajo a la izquierda, a 76 px del borde |
| Portada y cierre | Foto a todo el tamaño y panel de vidrio con el título en lima |
| Listas | Líneas finas; si llevan foto, va arriba y se funde con el fondo |
| Datos | Tabla con marco gris o barras, con el dato en lima, su fecha y su fuente |
| No usar | Flechas, íconos, etiquetas sobre el título, numeración de láminas, cifras sin fuente |

## 11. Historial

| Versión | Fecha | Qué |
|---|---|---|
| 2.7 | 24 dic 2026 | Tarjeta de enlace con foto y vidrio en las guías (D-237); los carruseles de Instagram pasan a este sistema (D-238) |
| 2.6 | 23 dic 2026 | El panel pasa al mismo sistema del sitio: letra, superficies, lima liso, botones solo con texto, tablas y acceso (D-226) |
| 2.5 | 23 dic 2026 | Bento con foto en «Es para ti si…» (D-224), orden de cada página (§4.1), diferencias entre sitio y panel (§1) y tabla de movimiento (§7). Rediseño aprobado por Sergio |
| 2.4 | 23 dic 2026 | Portada sin fotos con «Gradient Blinds», tarjeta de datos, equipo, tabla sobria y entradas con el scroll (D-223) |
| 2.3 | 23 dic 2026 | Listas que se tocan, carrusel en dos líneas, títulos que se despliegan y gráfico en lima (D-222) |
| 2.2 | 23 dic 2026 | Tarjetas translúcidas, vidrio sobre fotos, carrusel de tarjetas y tablas con marco gris (D-221) |
| 2.1 | 23 dic 2026 | Sitio: limpieza con la auditoría de hallmark y letra nueva (D-220). El panel no cambia |
| 2.0 | 23 nov 2026 | Reescrito con lo vigente: estilo Kept, un solo estilo por componente (D-161 a D-168), sitio corporativo (D-176). Las reglas viejas (morado en botones, tarjetas con humo, píldora activa morada…) salieron; están en [`decisiones-archivo.md`](decisiones-archivo.md) y en el historial de git |
| 1.0–1.6 | 20 nov 2026 | Sistema único para el sitio y el panel (D-145 a D-158) |
