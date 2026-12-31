export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_CLAVE = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

/** Sin estas variables el sitio público funciona con contenido de ejemplo y el portal avisa que falta conectarlo. */
export const SUPABASE_LISTO = Boolean(SUPABASE_URL && SUPABASE_CLAVE);

// Vercel publica estas direcciones por su cuenta; se usan mientras no se defina NEXT_PUBLIC_SITIO_URL.
const VERCEL = process.env.NEXT_PUBLIC_VERCEL_ENV === "production" ? process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL : process.env.NEXT_PUBLIC_VERCEL_BRANCH_URL;
export const SITIO_URL = (process.env.NEXT_PUBLIC_SITIO_URL || (VERCEL ? `https://${VERCEL}` : "http://localhost:3000")).replace(/\/$/, "");
export const ZONA_HORARIA = process.env.NEXT_PUBLIC_ZONA_HORARIA || "America/Mexico_City";
export const NOMBRE_SITIO = "Iglesia de Dios (7° día)";
