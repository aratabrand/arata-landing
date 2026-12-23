import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Los tamaños propios (text-v2-…) hay que declararlos: si no, tailwind-merge los toma por un color y
// los borra cuando van junto a text-white (D-220).
const twMerge = extendTailwindMerge({
  extend: { classGroups: { "font-size": [{ text: ["v2-hero", "v2-h2", "v2-h3", "v2-lead", "v2-cifra", "barra"] }] } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
