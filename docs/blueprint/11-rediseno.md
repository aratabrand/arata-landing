# 11 · Rediseño visual (D-219)

| Estado | Fecha | Aprueba |
|---|---|---|
| En la rama, **por ver y aprobar** | 23 dic 2026 | Sergio |

Pedido de Sergio: que el sitio no se vea hecho por IA, menos gráficas y vectores, fotos de alta calidad, tabla de comparación profesional, portafolio grande, el equipo con su foto y una portada con video de cine. Los textos aprobados (D-209 a D-216) no cambian.

## 1. Referencias y qué se tomó

| Sitio | Qué se tomó |
|---|---|
| Morse (capturas) | Foto grande redondeada con **una** pieza de interfaz encima; lista de tarjetas con la elegida en blanco |
| jords.co.uk | Trabajos en grande, uno por vista |
| sizzle.framer.media | Equipo: nombres enormes y la foto que sigue el cursor con una hoja de color detrás |
| jamesxi.com | Portada con video y secciones claras y oscuras alternadas |
| Skill hallmark | Lista de señales de «hecho por IA» |

## 2. Qué cambió

| Antes | Ahora |
|---|---|
| Líneas verticales, haces, halos y luces de fondo | Fondo liso |
| Última palabra de cada título en cursiva lima | Títulos de una sola manera; el lima queda para la portada, los botones y lo elegido |
| Píldoras encima de los títulos y punto que titila | Texto normal, o nada |
| Todo oscuro | Oscuro y claro (`#F4F4F1`) alternados |
| Ilustraciones SVG en «qué incluye», problema y pasos | Fotos con una pieza real, y listas con líneas |
| Capturas pequeñas en tarjetas | Una por vista a todo el ancho, con el celular encima |
| Comparación en tarjetas | Tabla blanca sobre oscuro, nuestra columna negra con encabezado lima |
| Cierre con collage | Foto a todo el ancho |

**Se conservan** (pedido de Sergio): los vectores animados de «¿Qué necesitas?» y los de garantía, y los íconos. `/lp/catalogos` conserva su mazo de bonos.

## 3. De dónde sale cada imagen

| Imagen | Origen | Pendiente |
|---|---|---|
| Video de la portada, `cierre`, `celular-*`, `portatil-*` | Escena 3D propia hecha en Blender con las capturas reales de Caravana, Ipol y Danrodedm. Sin costo ni licencia de terceros | — |
| `local-ipol`, `productos-caravana`, `teclado-caravana`, `danrodedm` | Publicadas por el cliente en el sitio que le hicimos | ◻ Permiso de cada cliente para usarlas en grande |
| `escritorio` | Shixart1985, CC BY 2.0, Wikimedia Commons | El crédito del footer es obligatorio |

**Regla:** una foto de banco nunca hace de cliente, de equipo ni de testimonio. Lo que es muestra lleva la palabra «Ejemplo».

## 4. El equipo: textos por aprobar

**Título**

- **A (puesta):** «Los tres con los que vas a hablar»
- B: «Tu página la hacen estas tres personas»
- C: «Somos tres. Te contestamos nosotros»

**Presentaciones**

| Persona | A (puesta) | B |
|---|---|---|
| Andrés · Comercial | Es con quien hablas primero. Entiende cómo vendes hoy y te arma la propuesta. | Te escucha, te dice qué necesitas y también qué no. |
| Sergio · Diseño y desarrollo | Diseña tu página, la construye y te la muestra antes de publicarla. | Hace tu página de principio a fin: el diseño, los textos y la programación. |
| Santiago · Automatización | Conecta tu página con lo que ya usas, para que nadie copie datos a mano. | Se encarga de que tus herramientas se hablen entre ellas. |

**Fotos (faltan):** una por persona, vertical, de la cintura hacia arriba, con luz de ventana y fondo liso, mínimo 1.200 px de alto. Van en `public/fotos/equipo/{sergio,andres,santiago}.webp` y se anotan en `content/equipo.ts`. Mientras falte una, la sección **no sale en producción** (`equipoVisible`).

## 5. Cómo se hace en código

| Pieza | Archivo |
|---|---|
| Foto con pieza encima, celular | `components/v2/Foto.tsx`, fotos en `content/fotos.ts` |
| Portada con video | `components/v2/Hero.tsx`, `HeroVideo.tsx`: póster en WebP (es el LCP); el video se pide después de abrir, nunca con ahorro de datos ni movimiento reducido, y tiene botón de pausa |
| Sección clara | `.v2-clara` en `app/globals.css` |
| Lista con foto al lado | `components/v2/Vitrina.tsx` |
| Equipo | `components/v2/Equipo.tsx`, `content/equipo.ts` |
| Carrusel de trabajos | `ShowcaseCarousel.tsx`, `PortfolioShowcase.tsx` |
| Comparación y «qué incluye» con fotos | `Servicio.tsx` (`Comparacion`, `IncluyeConFotos`) |
