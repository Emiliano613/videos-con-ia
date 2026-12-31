"use client";

import { Pencil, Plus, Search } from "lucide-react";
import { useState } from "react";
import { CampoArchivo } from "@/components/admin/campo-archivo";
import { useAviso } from "@/components/ui/avisos";
import { Boton } from "@/components/ui/boton";
import { BotonConfirmar } from "@/components/ui/confirmar";
import { Dialogo } from "@/components/ui/dialogo";
import { Campo, Casilla, Formulario, useFormulario } from "@/components/ui/formulario";
import { Ejemplo, Etiqueta, Vacio } from "@/components/ui/piezas";
import { eliminarContenido, guardarContenido } from "@/lib/acciones/admin";
import type { Campo as Definicion, Entidad, NombreEntidad } from "@/lib/admin/entidades";
import { aCampoLocal } from "@/lib/fechas";
import { normalizar } from "@/lib/texto";

export interface Fila { id: string; titulo: string; detalle: string; publicado: boolean; publico: boolean | null; es_ejemplo: boolean; valores: Record<string, unknown> }

function Entrada({ c, fila, entidad, alSubir }: { c: Definicion; fila: Fila | null; entidad: NombreEntidad; alSubir: (s: boolean) => void }) {
  const v = fila?.valores[c.nombre];
  if (c.tipo === "casilla") return <Casilla nombre={c.nombre} etiqueta={c.etiqueta} ayuda={c.ayuda} defaultChecked={fila ? Boolean(v) : Boolean(c.porDefecto)} />;
  if (c.tipo === "archivo") {
    return <CampoArchivo etiqueta={c.etiqueta} bucket={entidad} acepta={c.acepta} ayuda={c.ayuda} alCambiar={alSubir}
      inicial={fila ? { ruta: fila.valores.archivo_ruta as string | null, nombre: fila.valores.archivo_nombre as string | null, tamano: fila.valores.archivo_tamano as number | null } : undefined} />;
  }
  const base = { nombre: c.nombre, etiqueta: c.etiqueta, ayuda: c.ayuda, opcional: !c.requerido, required: c.requerido, className: c.medio ? "" : "sm:col-span-2" };
  const texto = v === null || v === undefined ? "" : String(v);
  if (c.tipo === "area") return <Campo como="textarea" rows={c.filas} defaultValue={texto} {...base} />;
  if (c.tipo === "seleccion") {
    return <Campo como="select" defaultValue={texto} {...base}><option value="" disabled>Elige una opción</option>{Object.entries(c.opciones!).map(([k, t]) => <option key={k} value={k}>{t}</option>)}</Campo>;
  }
  if (c.tipo === "fechahora") return <Campo type="datetime-local" defaultValue={texto && aCampoLocal(texto)} {...base} />;
  return <Campo type={{ fecha: "date", enlace: "url", texto: "text" }[c.tipo]} placeholder={c.tipo === "enlace" ? "https://" : undefined} defaultValue={texto} {...base} />;
}

function Guardar({ subiendo, nuevo }: { subiendo: boolean; nuevo: boolean }) {
  const { pendiente } = useFormulario();
  return <Boton type="submit" disabled={pendiente || subiendo}>{subiendo ? "Espera a que suba el archivo" : pendiente ? "Guardando…" : nuevo ? "Crear" : "Guardar cambios"}</Boton>;
}

/** Alta, edición y baja de cualquier tipo de contenido, a partir de su definición. */
export function Gestor({ entidad, def, filas }: { entidad: NombreEntidad; def: Entidad; filas: Fila[] }) {
  const [busqueda, setBusqueda] = useState("");
  const [abierto, setAbierto] = useState(false);
  const [edicion, setEdicion] = useState<{ fila: Fila | null; n: number }>({ fila: null, n: 0 });
  const [subiendo, setSubiendo] = useState(false);
  const avisar = useAviso();
  const abrir = (fila: Fila | null) => { setEdicion((e) => ({ fila, n: e.n + 1 })); setSubiendo(false); setAbierto(true); };
  const visibles = filas.filter((f) => normalizar(`${f.titulo} ${f.detalle}`).includes(normalizar(busqueda)));

  return (
    <>
      <div className="mb-5 flex flex-wrap gap-3">
        <label className="relative min-w-56 flex-1">
          <span className="sr-only">Buscar</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-tenue" aria-hidden />
          <input type="search" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder={`Buscar en ${def.titulo.toLowerCase()}`} className="min-h-12 w-full rounded-full border border-[#aebccb] bg-white pl-12 pr-5 text-base focus:outline-2 focus:outline-oro" />
        </label>
        <Boton onClick={() => abrir(null)}><Plus className="size-5" aria-hidden /> {def.nuevo}</Boton>
      </div>

      {filas.length === 0 ? <Vacio titulo={`Sin ${def.titulo.toLowerCase()}`}><p>{def.vacio}</p></Vacio>
        : visibles.length === 0 ? <p className="py-8 text-lg">Nada coincide con “{busqueda}”.</p> : (
          <ul className="divide-y divide-linea rounded-panel bg-white shadow-panel">
            {visibles.map((f) => (
              <li key={f.id} className="flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4 sm:px-6">
                <div className="min-w-0 flex-1 basis-64">
                  <p className="font-bold text-marino">{f.titulo}</p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-tenue">
                    {f.detalle}
                    {!f.publicado && <Etiqueta tono="alerta">Borrador</Etiqueta>}
                    {f.publico === false && <Etiqueta tono="oro">Solo miembros</Etiqueta>}
                    <Ejemplo si={f.es_ejemplo} />
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Boton variante="suave" tamano="s" onClick={() => abrir(f)} aria-label={`Editar ${f.titulo}`}><Pencil className="size-4" aria-hidden /> Editar</Boton>
                  <BotonConfirmar pregunta="¿Eliminar?" accion={() => eliminarContenido(entidad, f.id)}>Eliminar</BotonConfirmar>
                </div>
              </li>
            ))}
          </ul>
        )}

      <Dialogo abierto={abierto} alCerrar={() => setAbierto(false)} titulo={edicion.fila ? `Editar ${def.singular}` : def.nuevo}>
        <Formulario key={edicion.n} sinExito accion={guardarContenido.bind(null, entidad, edicion.fila?.id ?? null)} alExito={(r) => { avisar(true, r.mensaje!); setAbierto(false); }} className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {def.campos.map((c) => (
              <div key={c.nombre} className={`${c.medio ? "" : "sm:col-span-2"}`}><Entrada c={c} fila={edicion.fila} entidad={entidad} alSubir={setSubiendo} /></div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 border-t border-linea pt-6"><Guardar subiendo={subiendo} nuevo={!edicion.fila} /><Boton variante="suave" onClick={() => setAbierto(false)}>Cancelar</Boton></div>
        </Formulario>
      </Dialogo>
    </>
  );
}
