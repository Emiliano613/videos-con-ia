import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { SUPABASE_CLAVE, SUPABASE_URL } from "@/lib/entorno";

/** Cliente con la sesión de quien visita. Todas las consultas pasan por la RLS de esa persona. */
export async function crearCliente() {
  const almacen = await cookies();
  // El cliente compara la hora con el vencimiento de la sesión: debe ejecutarse por petición, nunca al prerenderizar.
  await io();
  return createServerClient(SUPABASE_URL, SUPABASE_CLAVE, {
    cookies: {
      getAll: () => almacen.getAll(),
      setAll: (lista) => {
        try {
          for (const { name, value, options } of lista) almacen.set(name, value, options);
        } catch {
          // Los Server Components no pueden escribir cookies; proxy.ts renueva la sesión.
        }
      },
    },
  });
}

/** Cliente anónimo y sin cookies, apto para funciones con "use cache". Solo ve contenido público. */
export const crearClientePublico = () =>
  createClient(SUPABASE_URL, SUPABASE_CLAVE, { auth: { persistSession: false, autoRefreshToken: false } });
