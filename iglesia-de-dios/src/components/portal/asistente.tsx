"use client";

import { ArrowUp, Check, Copy, HeartHandshake, MessagesSquare, RotateCcw, Square, SquarePen } from "lucide-react";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { TextoAsistente } from "@/components/portal/texto-asistente";
import { Boton } from "@/components/ui/boton";
import { Mensaje } from "@/components/ui/formulario";
import { Septimo } from "@/components/ui/piezas";
import { hayPeligro, MAX_PREGUNTA, recientes, type MensajeChat } from "@/lib/asistente/mensajes";

const IDEAS = [
  "¿Qué dice la Biblia sobre el sábado?",
  "Explícame el Salmo 23 con palabras sencillas",
  "Ayúdame a preparar un estudio para jóvenes sobre la fe",
  "¿Cómo envío una petición de oración?",
];

/**
 * La conversación vive solo en la memoria de esta pestaña, para no perderla al
 * abrir otra sección. Se borra al recargar, al cerrar y si entra otra persona.
 */
let guardada: { de: string; mensajes: MensajeChat[] } = { de: "", mensajes: [] };
const recordar = (de: string, mensajes: MensajeChat[]) => { guardada = { de, mensajes }; };

function Copiar({ texto }: { texto: string }) {
  const [listo, setListo] = useState(false);
  return (
    <button type="button" className="-ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-sm text-tenue transition-colors hover:text-marino"
      onClick={async () => { try { await navigator.clipboard.writeText(texto); setListo(true); setTimeout(() => setListo(false), 2000); } catch { /* el navegador no lo permitió */ } }}>
      {listo ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}<span aria-live="polite">{listo ? "Copiado" : "Copiar"}</span>
    </button>
  );
}

/** Aviso fijo, escrito por personas: no depende de la inteligencia artificial. */
function Ayuda() {
  const enlace = "inline-flex min-h-11 items-center rounded-full bg-marino px-5 font-bold text-white transition-colors hover:bg-acero";
  return (
    <li className="max-w-[46rem] rounded-panel border-2 border-oro bg-white px-5 py-5 sm:px-7">
      <p className="flex items-start gap-3 font-bold text-marino"><HeartHandshake className="mt-0.5 size-6 shrink-0 text-oro-hondo" strokeWidth={1.5} aria-hidden /> Si tú o alguien está en peligro, no lo enfrentes a solas.</p>
      <p className="mt-2">Llama ahora y acércate a una persona de confianza. La Línea de la Vida atiende gratis las 24 horas en México.</p>
      <p className="mt-4 flex flex-wrap gap-3"><a href="tel:911" className={enlace}>Emergencias: 911</a><a href="tel:8009112000" className={enlace}>Línea de la Vida: 800 911 2000</a></p>
    </li>
  );
}

export function Asistente({ usuario }: { usuario: string }) {
  const [mensajes, setMensajes] = useState<MensajeChat[]>(() => (guardada.de === usuario ? guardada.mensajes : []));
  const [parcial, setParcial] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState<string>();
  const [quedan, setQuedan] = useState<number>();
  const [borrador, setBorrador] = useState("");
  const corte = useRef<AbortController>(null);
  const caja = useRef<HTMLTextAreaElement>(null);
  const ultima = useRef<HTMLLIElement>(null);

  useEffect(() => () => corte.current?.abort(), []);
  const turnos = mensajes.filter((m) => m.autor === "yo").length;
  useEffect(() => { if (ocupado) ultima.current?.scrollIntoView({ block: "start" }); }, [turnos, ocupado]);

  const poner = (m: MensajeChat[]) => { setMensajes(m); recordar(usuario, m); };

  async function enviar(pregunta: string, previos = mensajes) {
    const texto = pregunta.trim();
    if (!texto || ocupado) return;
    const historia: MensajeChat[] = [...previos, { autor: "yo", texto }];
    poner(historia);
    setBorrador(""); setError(undefined); setParcial(""); setOcupado(true);
    const control = (corte.current = new AbortController());
    let recibido = "";
    try {
      const r = await fetch("/api/asistente", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mensajes: recientes(historia) }), signal: control.signal,
      });
      if (!r.ok || !r.body) {
        const { mensaje } = await r.json().catch(() => ({ mensaje: undefined }));
        setError(mensaje ?? "No pudimos responder. Inténtalo de nuevo.");
        return;
      }
      setQuedan(Number(r.headers.get("X-Preguntas-Restantes")));
      const lector = r.body.pipeThrough(new TextDecoderStream()).getReader();
      for (let t = await lector.read(); !t.done; t = await lector.read()) setParcial((recibido += t.value));
    } catch {
      if (!control.signal.aborted) setError(recibido ? "La respuesta se interrumpió. Puedes volver a intentarlo." : "Sin conexión. Revisa tu internet y vuelve a intentarlo.");
    } finally {
      if (recibido.trim()) poner([...historia, { autor: "asistente", texto: recibido.trim() }]);
      setParcial(""); setOcupado(false);
    }
  }

  function reintentar() {
    const i = mensajes.findLastIndex((m) => m.autor === "yo");
    if (i >= 0) void enviar(mensajes[i].texto, mensajes.slice(0, i));
  }
  /** Si se detuvo antes de recibir algo, la pregunta vuelve a la caja para no romper los turnos. */
  function preguntar(texto: string) {
    const sinRespuesta = mensajes.at(-1)?.autor === "yo";
    void enviar(texto, sinRespuesta ? mensajes.slice(0, -1) : mensajes);
  }
  function nueva() {
    corte.current?.abort();
    poner([]); setError(undefined); setQuedan(undefined);
    caja.current?.focus();
  }

  const idxUltima = mensajes.findLastIndex((m) => m.autor === "yo");
  const peligro = mensajes.findLastIndex((m) => m.autor === "yo" && hayPeligro(m.texto));
  const vacia = mensajes.length === 0;
  const sobra = borrador.length > MAX_PREGUNTA;

  return (
    <div className="flex min-h-[calc(100dvh-20rem)] flex-col lg:min-h-[calc(100dvh-17rem)]">
      {vacia ? (
        <section className="entra my-auto py-4">
          <Septimo className="text-marino" />
          <h2 className="titulo-m mt-5 max-w-xl text-marino">¿Qué te gustaría saber hoy?</h2>
          <p className="mt-2 max-w-xl text-tenue">Pregúntame sobre la Biblia, la vida cristiana, la congregación o cómo usar este portal.</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {IDEAS.map((i) => (
              <li key={i}><button type="button" onClick={() => preguntar(i)} className="h-full min-h-14 w-full rounded-campo border border-linea bg-white px-5 py-3.5 text-left text-marino transition-colors hover:border-oro hover:bg-oro-claro/15">{i}</button></li>
            ))}
          </ul>
        </section>
      ) : (
        <>
          <div className="mb-4 flex justify-end"><Boton variante="suave" tamano="s" className="min-h-11" onClick={nueva}><SquarePen className="size-4" aria-hidden /> Nueva conversación</Boton></div>
          <ol role="log" aria-label="Conversación con el asistente" aria-busy={ocupado} className="flex-1 space-y-6 pb-6">
            {mensajes.map((m, i) => (
              m.autor === "yo" ? (
                <Fragment key={i}>
                <li ref={i === idxUltima ? ultima : undefined} className="ml-auto w-fit max-w-[88%] scroll-mt-24 whitespace-pre-line break-words rounded-panel rounded-br-[0.25rem] bg-marino px-5 py-3 text-white sm:max-w-[75%] lg:scroll-mt-8">
                  <span className="sr-only">Tú: </span>{m.texto}
                </li>
                {i === peligro && <Ayuda />}
                </Fragment>
              ) : (
                <li key={i} className="max-w-[46rem] rounded-panel rounded-bl-[0.25rem] bg-white px-5 pb-2 pt-4 shadow-panel sm:px-7 sm:pt-6">
                  <span className="sr-only">Asistente: </span><TextoAsistente texto={m.texto} /><div className="mt-2"><Copiar texto={m.texto} /></div>
                </li>
              )
            ))}
            {ocupado && (
              <li className="max-w-[46rem] rounded-panel rounded-bl-[0.25rem] bg-white px-5 py-4 shadow-panel sm:px-7 sm:py-6">
                {parcial ? <TextoAsistente texto={parcial} /> : <span className="flex items-center gap-4 text-tenue"><Septimo cargando className="text-marino" /> Pensando la respuesta…</span>}
              </li>
            )}
          </ol>
        </>
      )}

      {error && (
        <div className="mb-4 flex flex-wrap items-center gap-3"><Mensaje ok={false}>{error}</Mensaje><Boton variante="linea" tamano="s" className="min-h-11" onClick={reintentar}><RotateCcw className="size-4" aria-hidden /> Reintentar</Boton></div>
      )}

      <form
        className="sticky bottom-[calc(4.25rem+env(safe-area-inset-bottom)+0.5rem)] z-10 rounded-panel border border-linea bg-white p-2 shadow-alto transition-colors focus-within:border-marino lg:bottom-4"
        onSubmit={(e) => { e.preventDefault(); if (!sobra) preguntar(borrador); }}
      >
        <div className="flex items-end gap-2">
          <textarea
            ref={caja} value={borrador} onChange={(e) => setBorrador(e.target.value)} rows={1} aria-label="Escribe tu pregunta" placeholder="Escribe tu pregunta" aria-invalid={sobra || undefined} aria-describedby="asistente-nota"
            className="field-sizing-content max-h-40 min-h-12 min-w-0 flex-1 resize-none bg-transparent px-3 py-2.5 text-base text-tinta outline-none placeholder:text-tenue"
            onKeyDown={(e) => {
              // Con teclado físico Intro envía; en el celular hace un renglón nuevo.
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && matchMedia("(pointer: fine)").matches) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); }
            }}
          />
          {ocupado
            ? <button type="button" onClick={() => corte.current?.abort()} aria-label="Detener la respuesta" className="grid size-12 shrink-0 place-items-center rounded-full bg-cielo text-marino transition-colors hover:bg-linea"><Square className="size-4 fill-current" aria-hidden /></button>
            : <button type="submit" disabled={!borrador.trim() || sobra} aria-label="Enviar pregunta" className="grid size-12 shrink-0 place-items-center rounded-full bg-oro text-noche transition-colors hover:bg-oro-claro disabled:opacity-45"><ArrowUp className="size-5" aria-hidden /></button>}
        </div>
        {(sobra || (quedan !== undefined && quedan <= 5)) && (
          <p role="status" className={`px-3 pb-1 text-sm ${sobra ? "text-alerta" : "text-tenue"}`}>{sobra ? `Tu pregunta es muy larga. Quita ${borrador.length - MAX_PREGUNTA} caracteres.` : quedan === 1 ? "Te queda 1 pregunta por hoy." : quedan ? `Te quedan ${quedan} preguntas por hoy.` : "Ya no te quedan preguntas por hoy."}</p>
        )}
      </form>
      <p id="asistente-nota" className="mt-4 max-w-3xl text-sm text-tenue">
        Es una inteligencia artificial y puede equivocarse: compara siempre con tu Biblia. No sustituye al pastor. Lo que escribes se envía a un servicio externo para responderte y aquí no se guarda; evita datos privados. <Link href="/privacidad" className="font-bold text-acero underline underline-offset-4">Aviso de privacidad</Link>
      </p>
    </div>
  );
}

/** Acceso directo en el celular, donde el menú lateral no está a la vista. */
export function EnlaceAsistente() {
  return (
    <Link href="/mi-iglesia/asistente" className="fondo-noche group flex items-center gap-4 rounded-panel px-5 py-5 text-white sm:px-7">
      <MessagesSquare className="size-8 shrink-0 text-oro" strokeWidth={1.5} aria-hidden />
      <span><span className="block font-titulo text-xl">Pregúntale al asistente</span><span className="block text-sm text-white/80">Dudas de la Biblia, de la congregación o del portal</span></span>
    </Link>
  );
}
