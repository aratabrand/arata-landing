// Escena del acceso (D-226): el mismo fondo de la portada del sitio («Gradient Blinds», D-223) en imagen
// fija (6 KB en celular, 20 KB en computador), con sombra detrás del logo y del texto. Sin JavaScript.
// Las copias viven en public/panel/: en panel.aratasan.com lo que no es /panel se redirige al sitio (D-115).
// Antes: esfera de luz con cuadrícula y halo (D-136), que el sistema de diseño ya no usa.
export default function EscenaAcceso() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-noche">
      <picture>
        <source media="(min-width: 1024px)" srcSet="/panel/acceso-pc.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element -- imagen fija de 6 KB, decorativa */}
        <img src="/panel/acceso-cel.webp" alt="" decoding="async" className="h-full w-full object-cover" />
      </picture>
      <div className="pn-escena-sombra absolute inset-0" />
    </div>
  );
}
