import Link from "next/link";
import { PanelHeader, PanelPage } from "./ui";

// Configuración (nació en D-120, archivada; marco actual D-136): reúne en tarjetas lo que antes eran opciones sueltas del menú.
// Equipo y Notificaciones existen solo para la agencia (D-109, D-119).

export default function Configuracion({ agencia }: { agencia: boolean }) {
  const tarjetas = [
    { href: "/panel/sitio", titulo: "Ajustes del sitio", texto: "Cómo sale tu página en Google, el título y el texto de la portada y los botones. Guardas y publicas.", ver: true },
    { href: "/panel/equipo", titulo: "Equipo", texto: "Quién hace parte del equipo, si es socio y cuánto ha ganado cada uno por proyecto.", ver: agencia },
    { href: "/panel/notificaciones", titulo: "Notificaciones", texto: "Activa los avisos en este celular o computador y revisa el historial completo de cambios.", ver: agencia },
  ].filter((t) => t.ver);

  return (
    <PanelPage>
      <PanelHeader titulo="Configuración" bajada="Ajustes del panel y de tu página." />
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tarjetas.map(({ href, titulo, texto }) => (
          <li key={href}>
            <Link
              href={href}
              className="v2-card flex h-full flex-col p-5 transition-colors hover:border-white/20 sm:p-6"
            >
              <h2 className="text-v2-h3 text-white">{titulo}</h2>
              <p className="mt-1.5 text-sm text-fog">{texto}</p>
            </Link>
          </li>
        ))}
      </ul>
    </PanelPage>
  );
}
