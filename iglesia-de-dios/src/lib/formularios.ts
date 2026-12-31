import { z } from "zod";
import type { Resultado } from "@/lib/tipos";

/** Convierte los errores de zod en { campo: mensaje } para pintarlos junto a cada campo. */
export function erroresDe(error: z.ZodError): Resultado {
  const errores: Record<string, string> = {};
  for (const i of error.issues) errores[String(i.path[0])] ??= i.message;
  return { ok: false, errores, mensaje: "Revisa los campos marcados." };
}

/** Destino interno seguro: solo rutas del propio sitio. */
export function rutaInterna(valor: unknown, porDefecto = "/mi-iglesia") {
  return typeof valor === "string" && /^\/(?![/\\])[\w\-/?=&%.]*$/.test(valor) ? valor : porDefecto;
}

export const texto = (min: number, max: number, vacio: string) =>
  z.string().trim().min(min, min > 1 ? `${vacio} Mínimo ${min} caracteres.` : vacio).max(max, `Máximo ${max} caracteres.`);

/** Campo de texto opcional: el vacío se guarda como null. */
export const opcional = (max: number) =>
  z.string().trim().max(max, `Máximo ${max} caracteres.`).optional().transform((v) => v || null);

export const enlaceOpcional = z.string().trim().optional().transform((v) => v || null)
  .refine((v) => v === null || (/^https:\/\//i.test(v) && URL.canParse(v)), "Escribe un enlace completo que empiece con https://");

export const casilla = z.string().optional().transform((v) => v === "on" || v === "true");
