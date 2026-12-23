import type { IconProps } from "@phosphor-icons/react";
import {
  ArrowRight as PArrowRight,
  Bell as PBell,
  CaretLeft,
  CaretRight,
  CaretUpDown,
  Check as PCheck,
  CheckCircle,
  EnvelopeSimple,
  GearSix,
  Kanban,
  SidebarSimple,
  ListChecks as PListChecks,
  Circle as PCircle,
  CircleHalf,
  Lock as PLock,
  MagnifyingGlass,
  Moon as PMoon,
  PencilSimple,
  Plus as PPlus,
  SquaresFour,
  Sun as PSun,
  Trash,
  Users as PUsers,
  Wallet as PWallet,
  WarningCircle,
  WhatsappLogo,
  X as PX,
} from "@phosphor-icons/react/dist/ssr";

// Íconos del panel (D-149): Phosphor en trazo "light", igual que el sitio (D-147). Lucide se veía
// "de IA". Solo donde no hay texto que lo diga: menú, botones de un solo ícono, casillas, buscar y errores.
// Los botones con texto van sin ícono (D-226). Se exportan con los nombres que usaba Lucide para no tocar cada componente.
// Copia aparte de components/v2/iconos.tsx a propósito: el panel no importa piezas del sitio (D-135).

type Icono = (props: IconProps) => React.ReactElement;

function fino(Base: React.ComponentType<IconProps>, peso: IconProps["weight"] = "light"): Icono {
  const Componente = (props: IconProps) => <Base weight={peso} {...props} />;
  return Componente;
}

export const ArrowRight = fino(PArrowRight);
export const Bell = fino(PBell);
export const Check = fino(PCheck, "regular");
export const ChevronLeft = fino(CaretLeft);
export const ChevronRight = fino(CaretRight);
export const ChevronsUpDown = fino(CaretUpDown);
export const CircleAlert = fino(WarningCircle);
export const CircleCheck = fino(CheckCircle);
export const LayoutDashboard = fino(SquaresFour);
export const Lock = fino(PLock);
export const Mail = fino(EnvelopeSimple);
export const MessageCircle = fino(WhatsappLogo);
export const Moon = fino(PMoon);
export const Pencil = fino(PencilSimple);
export const Plus = fino(PPlus);
export const Search = fino(MagnifyingGlass);
export const Settings = fino(GearSix);
export const SquareKanban = fino(Kanban);
export const MenuRecoger = fino(SidebarSimple);
export const ListChecks = fino(PListChecks);
export const Circle = fino(PCircle);
export const CircleMedio = fino(CircleHalf);
export const Sun = fino(PSun);
export const Trash2 = fino(Trash);
export const Users = fino(PUsers);
export const Wallet = fino(PWallet);
export const X = fino(PX);
