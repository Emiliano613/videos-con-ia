import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { SITIO_URL, SUPABASE_LISTO } from "@/lib/entorno";
import { rutaInterna } from "@/lib/formularios";
import { crearCliente } from "@/lib/supabase/servidor";

/** Destino de los enlaces de correo: acepta token_hash (plantillas del proyecto) y code (plantillas por defecto de Supabase). */
export async function GET(solicitud: NextRequest) {
  const q = solicitud.nextUrl.searchParams;
  const hash = q.get("token_hash");
  const codigo = q.get("code");
  if (SUPABASE_LISTO && (hash || codigo)) {
    const supabase = await crearCliente();
    const { error } = hash
      ? await supabase.auth.verifyOtp({ token_hash: hash, type: (q.get("type") ?? "email") as EmailOtpType })
      : await supabase.auth.exchangeCodeForSession(codigo!);
    if (!error) return NextResponse.redirect(new URL(rutaInterna(q.get("siguiente")), SITIO_URL));
  }
  return NextResponse.redirect(new URL("/acceso?aviso=enlace-vencido", SITIO_URL));
}
