"use client";

import { HandHeart, LockKeyhole, UsersRound } from "lucide-react";
import { useState } from "react";
import { EstadoDePeticion } from "@/components/portal/estado-peticion";
import { useAccion } from "@/components/ui/avisos";
import { Boton } from "@/components/ui/boton";
import { BotonConfirmar } from "@/components/ui/confirmar";
import { Campo, Enviar, Formulario, useFormulario } from "@/components/ui/formulario";
import { Etiqueta, Vacio } from "@/components/ui/piezas";
import { cambiarEstadoPeticion, cambiarVisibilidad, eliminarPeticion, enviarPeticion } from "@/lib/acciones/comunidad";
import { fechaMedia } from "@/lib/fechas";
import type { Peticion } from "@/lib/tipos";

const OPCIONES = [
  { valor: "privada", titulo: "Privada", texto: "Solo tú puedes leerla.", icono: LockKeyhole },
  { valor: "lideres", titulo: "Compartir con los líderes", texto: "La leen los líderes de oración y los administradores.", icono: UsersRound },
] as const;

function Visibilidad() {
  const error = useFormulario().estado?.errores?.visibilidad;
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-bold text-marino">¿Quién puede leerla?</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {OPCIONES.map(({ valor, titulo, texto, icono: Icono }) => (
          <label key={valor} className="flex cursor-pointer gap-3 rounded-campo border border-[#aebccb] bg-white p-4 transition-colors hover:border-acero has-checked:border-marino has-checked:bg-cielo has-checked:ring-1 has-checked:ring-marino has-focus-visible:outline-3 has-focus-visible:outline-oro">
            <input type="radio" name="visibilidad" value={valor} data-invalido={error ? "" : undefined} className="mt-1.5 size-4 shrink-0 accent-marino" />
            <span><span className="flex items-center gap-2 font-bold text-marino"><Icono className="shrink-0 size-4" aria-hidden /> {titulo}</span><span className="block text-sm text-tenue">{texto}</span></span>
          </label>
        ))}
      </div>
      {error && <p className="mt-1.5 text-sm text-alerta">{error}</p>}
    </fieldset>
  );
}

export function NuevaPeticion() {
  const [enviada, setEnviada] = useState<{ folio: number; mensaje: string } | null>(null);
  if (enviada) {
    return (
      <div role="status" className="fondo-noche rounded-panel p-8 text-white sm:p-10">
        <HandHeart className="size-10 text-oro" strokeWidth={1.5} aria-hidden />
        <h2 className="titulo-m mt-4">Tu petición fue enviada</h2>
        <p className="mt-2 text-white/85">{enviada.mensaje}</p>
        <p className="mt-4 text-oro-claro">Folio {String(enviada.folio).padStart(5, "0")}</p>
        <Boton variante="cristal" className="mt-6" onClick={() => setEnviada(null)}>Escribir otra</Boton>
      </div>
    );
  }
  return (
    <div className="rounded-panel bg-white p-6 shadow-panel sm:p-8">
      <h2 className="text-2xl text-marino">Nueva petición</h2>
      <Formulario accion={enviarPeticion} sinExito className="mt-5 space-y-5" alExito={(r) => setEnviada({ folio: r.folio!, mensaje: r.mensaje! })}>
        <Campo etiqueta="Asunto" nombre="asunto" maxLength={120} placeholder="Por ejemplo: salud de mi mamá" required />
        <Campo como="textarea" etiqueta="Tu petición" nombre="contenido" rows={5} maxLength={3000} required ayuda="Si hablas de otra persona, cuida su intimidad y pídele permiso." />
        <Visibilidad />
        <Enviar>Enviar petición</Enviar>
      </Formulario>
    </div>
  );
}

function TarjetaPeticion({ p }: { p: Peticion }) {
  const { pendiente, ejecutar } = useAccion();
  const privada = p.visibilidad === "privada";
  const abierta = p.estado === "recibida" || p.estado === "en_oracion";
  return (
    <li className="rounded-panel bg-white p-6 shadow-panel">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><h3 className="text-xl text-marino">{p.asunto}</h3><p className="text-sm text-tenue">Folio {String(p.folio).padStart(5, "0")}, {fechaMedia(p.creado_en)}</p></div>
        <Etiqueta tono={privada ? "marino" : "oro"}>{privada ? <LockKeyhole className="size-3.5" aria-hidden /> : <UsersRound className="size-3.5" aria-hidden />}{privada ? "Privada" : "Compartida con líderes"}</Etiqueta>
      </div>
      <p className="mt-3 whitespace-pre-line">{p.contenido}</p>
      <EstadoDePeticion estado={p.estado} />
      {p.respuestas_peticion.length > 0 && (
        <ul className="mt-5 space-y-3 border-l-2 border-oro pl-5">
          {p.respuestas_peticion.map((r) => <li key={r.id}><p className="whitespace-pre-line">{r.mensaje}</p><p className="mt-0.5 text-sm text-tenue">{r.autor_nombre}, {fechaMedia(r.creado_en)}</p></li>)}
        </ul>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-linea pt-4">
        <Boton variante="suave" tamano="s" disabled={pendiente} onClick={() => ejecutar(() => cambiarEstadoPeticion(p.id, abierta ? "respondida" : "recibida"))}>{abierta ? "Dios respondió" : "Volver a abrir"}</Boton>
        <Boton variante="suave" tamano="s" disabled={pendiente} onClick={() => ejecutar(() => cambiarVisibilidad(p.id, privada ? "lideres" : "privada"))}>{privada ? "Compartir con líderes" : "Hacer privada"}</Boton>
        <BotonConfirmar pregunta="¿Eliminarla para siempre?" accion={() => eliminarPeticion(p.id)}>Eliminar</BotonConfirmar>
      </div>
    </li>
  );
}

export function MisPeticiones({ lista }: { lista: Peticion[] }) {
  if (!lista.length) return <Vacio titulo="Aún no has enviado peticiones"><p>Escribe la primera. Aquí podrás seguir su avance y leer lo que respondan los líderes.</p></Vacio>;
  return <ul className="space-y-4">{lista.map((p) => <TarjetaPeticion key={p.id} p={p} />)}</ul>;
}
