"use client";

import { useState } from "react";
import { useAccion } from "@/components/ui/avisos";
import { Campo, Enviar, Formulario } from "@/components/ui/formulario";
import { Vacio } from "@/components/ui/piezas";
import { cambiarEstadoPeticion, responderPeticion } from "@/lib/acciones/comunidad";
import { fechaMedia } from "@/lib/fechas";
import { ESTADOS_PETICION, type Peticion } from "@/lib/tipos";

function Tarjeta({ p }: { p: Peticion }) {
  const { pendiente, ejecutar } = useAccion();
  return (
    <li className="rounded-panel bg-white p-6 shadow-panel">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><h2 className="text-xl text-marino">{p.asunto}</h2><p className="text-sm text-tenue">{p.autor_nombre}, {fechaMedia(p.creado_en)}. Folio {String(p.folio).padStart(5, "0")}</p></div>
        <label className="flex items-center gap-2 text-sm"><span className="text-tenue">Estado</span>
          <select value={p.estado} disabled={pendiente} onChange={(e) => { const v = e.target.value; ejecutar(() => cambiarEstadoPeticion(p.id, v)); }} className="min-h-10 rounded-full border border-[#aebccb] bg-white px-4">
            {Object.entries(ESTADOS_PETICION).map(([k, t]) => <option key={k} value={k}>{t}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-4 whitespace-pre-line">{p.contenido}</p>
      {p.respuestas_peticion.length > 0 && (
        <ul className="mt-5 space-y-3 border-l-2 border-oro pl-5">{p.respuestas_peticion.map((r) => <li key={r.id}><p className="whitespace-pre-line">{r.mensaje}</p><p className="text-sm text-tenue">{r.autor_nombre}, {fechaMedia(r.creado_en)}</p></li>)}</ul>
      )}
      <details className="mt-4 border-t border-linea pt-3">
        <summary className="inline-flex min-h-11 items-center font-bold text-acero underline-offset-4 hover:underline">Escribir a {p.autor_nombre.split(" ")[0]}</summary>
        <Formulario accion={responderPeticion} className="mt-2 space-y-4" alExito={(_, f) => f.reset()}>
          <input type="hidden" name="peticion_id" value={p.id} />
          <Campo como="textarea" etiqueta="Mensaje" nombre="mensaje" rows={3} maxLength={2000} required ayuda="Lo leerán la persona y los demás líderes." />
          <Enviar tamano="s">Enviar mensaje</Enviar>
        </Formulario>
      </details>
    </li>
  );
}

export function PeticionesCompartidas({ lista }: { lista: Peticion[] }) {
  const [abiertas, setAbiertas] = useState(true);
  const visibles = lista.filter((p) => (p.estado === "recibida" || p.estado === "en_oracion") === abiertas);
  return (
    <>
      <div role="group" aria-label="Filtrar" className="mb-6 inline-flex rounded-full bg-cielo p-1">
        {[true, false].map((v) => <button key={String(v)} type="button" aria-pressed={abiertas === v} onClick={() => setAbiertas(v)} className="min-h-10 rounded-full px-5 text-sm font-bold text-marino aria-pressed:bg-marino aria-pressed:text-white">{v ? "Abiertas" : "Respondidas y cerradas"}</button>)}
      </div>
      {visibles.length ? <ul className="max-w-3xl space-y-5">{visibles.map((p) => <Tarjeta key={p.id} p={p} />)}</ul>
        : <Vacio titulo={abiertas ? "No hay peticiones abiertas" : "Nada por aquí todavía"}><p>Las peticiones privadas no aparecen en esta lista: solo su autor puede leerlas.</p></Vacio>}
    </>
  );
}
