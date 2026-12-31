"use client";

import { useState } from "react";
import { BotonConfirmar } from "@/components/ui/confirmar";
import { Boton } from "@/components/ui/boton";
import { Campo, Casilla, Enviar, Formulario, Mensaje } from "@/components/ui/formulario";
import { Etiqueta } from "@/components/ui/piezas";
import { eliminarTestimonio, enviarTestimonio } from "@/lib/acciones/comunidad";
import type { Testimonio } from "@/lib/tipos";

export function NuevoTestimonio() {
  const [enviado, setEnviado] = useState<string>();
  return (
    <div className="rounded-panel bg-white p-6 shadow-panel sm:p-8">
      <h2 className="text-2xl text-marino">Comparte tu testimonio</h2>
      {enviado ? (
        <div className="mt-5 space-y-5"><Mensaje ok>{enviado}</Mensaje><Boton variante="suave" onClick={() => setEnviado(undefined)}>Escribir otro</Boton></div>
      ) : (
        <Formulario accion={enviarTestimonio} sinExito className="mt-5 space-y-5" alExito={(r) => setEnviado(r.mensaje)}>
          <Campo etiqueta="Título" nombre="titulo" maxLength={120} required />
          <Campo como="textarea" etiqueta="Tu testimonio" nombre="contenido" rows={7} maxLength={5000} required />
          <Casilla nombre="mostrar_nombre" defaultChecked etiqueta="Mostrar mi nombre" ayuda="Si lo desactivas aparecerá como anónimo." />
          <Enviar>Enviar a revisión</Enviar>
        </Formulario>
      )}
    </div>
  );
}

const ESTADO = { pendiente: ["marino", "En revisión"], aprobado: ["bien", "Publicado"], rechazado: ["alerta", "No publicado"] } as const;

export function MisTestimonios({ lista }: { lista: Testimonio[] }) {
  if (!lista.length) return null;
  return (
    <section>
      <h2 className="mb-3 text-2xl text-marino">Los que has enviado</h2>
      <ul className="divide-y divide-linea">
        {lista.map((t) => {
          const [tono, texto] = ESTADO[t.estado ?? "pendiente"];
          return (
            <li key={t.id} className="flex flex-wrap items-center gap-3 py-4">
              <span className="mr-auto font-bold text-marino">{t.titulo}</span>
              <Etiqueta tono={tono}>{texto}</Etiqueta>
              <BotonConfirmar pregunta="¿Eliminarlo?" accion={() => eliminarTestimonio(t.id)}>Eliminar</BotonConfirmar>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
