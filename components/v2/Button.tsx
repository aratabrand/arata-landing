import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Botón v2 = el del panel (.v2-primario = .pn-primario, D-164). docs/sistema-de-diseno.md §4.
// - primary:   lima con texto tinta (.v2-primario). Uno por vista.
// - secondary: superficie oscura con borde fino.
// - ghost:     solo texto.
// Los botones van solo con texto, sin íconos ni flechas (D-220).
// Píldora (rounded-full), igual que el panel. Lima para actuar; el morado queda para datos y gráficas.
// Alto mínimo 44 px (área táctil).

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors duration-200";

const variants: Record<Variant, string> = {
  primary: "v2-primario",
  secondary: "border border-white/10 bg-surface-2 text-white hover:border-white/16 hover:bg-surface-3",
  ghost: "text-white hover:text-fog",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

/** Clases del botón, para enlaces o <button> que no usan este componente (formulario, cookies). */
export function clasesBoton({ variant = "primary", size = "md" }: { variant?: Variant; size?: Size } = {}) {
  return cn(base, variants[variant], variant === "ghost" ? "h-11 px-1 text-sm" : sizes[size]);
}

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  className,
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  external?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const cls = cn(clasesBoton({ variant, size }), className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} onClick={onClick}>
      {children}
    </Link>
  );
}
