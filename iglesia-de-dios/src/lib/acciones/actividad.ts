"use server";

import { z } from "zod";
import { SUPABASE_LISTO } from "@/lib/entorno";
import { crearCliente } from "@/lib/supabase/servidor";

/** Cuenta una reproducción. No guarda quién la hizo. */
export async function contarReproduccion(predicacionId: string) {
  if (!SUPABASE_LISTO || !z.uuid().safeParse(predicacionId).success) return;
  await (await crearCliente()).rpc("registrar_actividad", { p_tipo: "predicacion_vista", p_objeto: predicacionId });
}
