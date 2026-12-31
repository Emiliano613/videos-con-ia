import { createBrowserClient } from "@supabase/ssr";
import { SUPABASE_CLAVE, SUPABASE_URL } from "@/lib/entorno";

/** Cliente para el navegador. Solo se usa para subir archivos; la RLS decide si se permite. */
export const crearClienteNavegador = () => createBrowserClient(SUPABASE_URL, SUPABASE_CLAVE);
