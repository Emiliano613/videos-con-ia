/** Lee la respuesta por partes (formato SSE de chat completions) y entrega el texto según llega. */
export async function* leerFlujo(cuerpo: ReadableStream<Uint8Array>): AsyncGenerator<{ texto?: string; fin?: string }> {
  let resto = "";
  const lector = cuerpo.pipeThrough(new TextDecoderStream() as ReadableWritablePair<string, Uint8Array>).getReader();
  try {
    for (;;) {
      const { done, value } = await lector.read();
      resto += value ?? "";
      const lineas = resto.split(/\r?\n/);
      resto = done ? "" : lineas.pop()!;
      for (const l of lineas) {
        if (!l.startsWith("data:")) continue;
        const dato = l.slice(5).trim();
        if (!dato || dato === "[DONE]") continue;
        const j = JSON.parse(dato) as { error?: unknown; errors?: unknown[]; choices?: { delta?: { content?: string | number | null }; finish_reason?: string | null }[] };
        if (j.error || j.errors?.length) throw new Error("el servicio interrumpió la respuesta");
        const c = j.choices?.[0];
        const texto = c?.delta?.content;
        if (texto !== undefined && texto !== null && texto !== "") yield { texto: String(texto) };
        if (c?.finish_reason) yield { fin: c.finish_reason };
      }
      if (done) return;
    }
  } finally { await lector.cancel().catch(() => {}); }
}
