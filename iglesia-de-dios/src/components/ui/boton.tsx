import Link from "next/link";
import type { ComponentProps } from "react";

const VARIANTES = {
  oro: "bg-oro text-noche hover:bg-oro-claro",
  marino: "bg-marino text-white hover:bg-acero",
  cristal: "cristal text-white hover:bg-white/15",
  linea: "border border-marino/25 text-marino hover:border-marino hover:bg-niebla",
  suave: "bg-cielo text-marino hover:bg-linea",
  peligro: "border border-alerta/30 text-alerta hover:bg-alerta-fondo",
} as const;
const TAMANOS = {
  m: "min-h-12 px-6 text-base",
  s: "min-h-10 px-4 text-sm",
} as const;

export interface EstiloBoton { variante?: keyof typeof VARIANTES; tamano?: keyof typeof TAMANOS }

export const claseBoton = ({ variante = "marino", tamano = "m" }: EstiloBoton = {}) =>
  `inline-flex items-center justify-center gap-2 rounded-full font-bold leading-tight whitespace-nowrap transition-[background-color,border-color,transform,opacity] duration-200 active:scale-[0.98] disabled:opacity-55 ${VARIANTES[variante]} ${TAMANOS[tamano]}`;

export function Boton({ variante, tamano, className = "", type = "button", ...resto }: ComponentProps<"button"> & EstiloBoton) {
  return <button type={type} className={`${claseBoton({ variante, tamano })} ${className}`} {...resto} />;
}

export function EnlaceBoton({ variante, tamano, className = "", ...resto }: ComponentProps<typeof Link> & EstiloBoton) {
  return <Link className={`${claseBoton({ variante, tamano })} ${className}`} {...resto} />;
}
