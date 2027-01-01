import { leerFlujo } from "@/lib/asistente/flujo";
import { describirCongregacion, INSTRUCCIONES } from "@/lib/asistente/instrucciones";
import { esquemaConversacion } from "@/lib/asistente/mensajes";
import { ASISTENTE_LISTO, ErrorServicio, preguntar, type Turno } from "@/lib/asistente/servicio";
import { ajustesAsistente, anunciosVigentes, documentosMiembro, eventosMiembro, predicacionesMiembro } from "@/lib/datos/miembro";
import { obtenerConfiguracion } from "@/lib/datos/publico";
import { obtenerPerfil } from "@/lib/sesion";
import { crearCliente } from "@/lib/supabase/servidor";

const falla = (estado: number, mensaje: string) => Response.json({ mensaje }, { status: estado, headers: { "Cache-Control": "no-store" } });
const NO_DISPONIBLE = "El asistente no está disponible en este momento. Inténtalo más tarde.";

/** Solo acepta peticiones hechas desde el propio sitio. */
function mismoSitio(r: Request) {
  const origen = r.headers.get("origin");
  return Boolean(origen && URL.canParse(origen) && new URL(origen).host === (r.headers.get("x-forwarded-host") ?? r.headers.get("host")));
}

/**
 * Responde una pregunta. Solo para cuentas activas y dentro de su límite diario.
 * La conversación viaja en la petición y no se guarda ni se escribe en los registros.
 */
export async function POST(request: Request) {
  if (!mismoSitio(request)) return falla(403, "Petición no permitida.");
  const perfil = await obtenerPerfil();
  if (!perfil) return falla(401, "Tu sesión terminó. Vuelve a entrar para seguir conversando.");
  if (perfil.estado !== "activo") return falla(403, "Tu cuenta todavía no está activa.");
  if (!ASISTENTE_LISTO) return falla(503, "El asistente todavía no está activado.");

  const v = esquemaConversacion.safeParse(await request.json().catch(() => null));
  if (!v.success) return falla(400, "No pudimos leer tu pregunta. Empieza una conversación nueva.");

  const { data: quedan, error } = await (await crearCliente()).rpc("asistente_apartar");
  if (error) return falla(503, NO_DISPONIBLE);
  if (quedan === null) return falla(503, "El asistente está en pausa por ahora.");
  if (quedan < 0) return falla(429, "Llegaste al límite de preguntas de hoy. Mañana puedes seguir conversando.");

  const [config, ajustes, eventos, predicaciones, documentos, anuncios] = await Promise.all([
    obtenerConfiguracion(), ajustesAsistente(), eventosMiembro(), predicacionesMiembro(), documentosMiembro(), anunciosVigentes(8),
  ]);
  const congregacion = describirCongregacion({ config, notas: ajustes.notas, eventos, predicaciones, documentos, anuncios, ahora: new Date() });

  const mensajes: Turno[] = [
    { role: "system", content: `${INSTRUCCIONES}\n\n${congregacion}` },
    ...v.data.mensajes.map((m): Turno => ({ role: m.autor === "yo" ? "user" : "assistant", content: m.texto })),
  ];
  const corte = new AbortController();
  let respuesta: ReadableStream<Uint8Array>;
  try {
    respuesta = await preguntar(mensajes, AbortSignal.any([request.signal, corte.signal]));
  } catch (e) {
    // Solo el tipo de error: nunca la pregunta.
    console.error("asistente:", e instanceof ErrorServicio ? e.message : (e as Error).name);
    if (e instanceof ErrorServicio && e.cuotaAgotada) return falla(503, "Por hoy se terminaron las preguntas disponibles para toda la congregación. Mañana el asistente vuelve a responder.");
    if (e instanceof ErrorServicio && e.estado === 429) return falla(503, "Hay muchas personas preguntando a la vez. Espera un minuto y vuelve a intentarlo.");
    return falla(503, NO_DISPONIBLE);
  }

  const codificador = new TextEncoder();
  const cuerpo = new ReadableStream<Uint8Array>({
    async start(salida) {
      const escribir = (t: string) => salida.enqueue(codificador.encode(t));
      let escrito = false, fin = "";
      try {
        for await (const parte of leerFlujo(respuesta)) {
          if (parte.texto) { escribir(parte.texto); escrito = true; }
          if (parte.fin) fin = parte.fin;
        }
        if (!escrito) throw new Error("respuesta vacía");
        if (fin === "length") escribir("\n\nLa respuesta quedó muy larga y se cortó aquí. Pídeme que continúe o hazme una pregunta más concreta.");
        salida.close();
      } catch (e) {
        if (!request.signal.aborted && !corte.signal.aborted) console.error("asistente, respuesta interrumpida:", (e as Error).name);
        try { salida.error(e); } catch { /* quien preguntaba ya se fue */ }
      }
    },
    cancel() { corte.abort(); },
  });
  return new Response(cuerpo, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store, no-transform", "X-Preguntas-Restantes": String(quedan) } });
}
