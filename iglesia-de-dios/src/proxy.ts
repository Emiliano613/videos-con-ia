import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_CLAVE, SUPABASE_LISTO, SUPABASE_URL } from "@/lib/entorno";

/** Renueva la sesión y envía a la pantalla de acceso a quien no la tiene. El permiso real se comprueba en cada página y en la base de datos. */
export async function proxy(solicitud: NextRequest) {
  if (!SUPABASE_LISTO) return NextResponse.next();

  let respuesta = NextResponse.next({ request: solicitud });
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_CLAVE, {
    cookies: {
      getAll: () => solicitud.cookies.getAll(),
      setAll: (lista) => {
        for (const { name, value } of lista) solicitud.cookies.set(name, value);
        respuesta = NextResponse.next({ request: solicitud });
        for (const { name, value, options } of lista) respuesta.cookies.set(name, value, options);
      },
    },
  });
  const { data } = await supabase.auth.getClaims();

  if (!data?.claims) {
    const destino = solicitud.nextUrl.clone();
    destino.pathname = "/acceso";
    destino.search = `?siguiente=${encodeURIComponent(solicitud.nextUrl.pathname)}`;
    return NextResponse.redirect(destino);
  }
  return respuesta;
}

export const config = { matcher: ["/mi-iglesia/:path*", "/admin/:path*"] };
