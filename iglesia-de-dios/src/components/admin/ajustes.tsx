"use client";

import { useState, type ReactNode } from "react";
import { CampoArchivo } from "@/components/admin/campo-archivo";
import { Boton } from "@/components/ui/boton";
import { BotonConfirmar } from "@/components/ui/confirmar";
import { Campo, Casilla, Enviar, Formulario, Mensaje, useFormulario } from "@/components/ui/formulario";
import { borrarEjemplos, guardarAjustes, guardarAsistente } from "@/lib/acciones/admin";
import type { AjustesAsistente, Configuracion } from "@/lib/tipos";

function Bloque({ titulo, children }: { titulo: string; children: ReactNode }) {
  return <section className="grid gap-6 border-t border-linea py-10 lg:grid-cols-[14rem_1fr] lg:gap-12"><h2 className="text-2xl text-marino">{titulo}</h2><div className="grid max-w-2xl gap-5 sm:grid-cols-2 [&>.ancho]:sm:col-span-2">{children}</div></section>;
}

function AvisoGuardado() {
  const { estado, pendiente } = useFormulario();
  return estado?.mensaje && !pendiente ? <Mensaje ok={estado.ok}>{estado.mensaje}</Mensaje> : null;
}

/** Barra que acompaña al formulario para que guardar y su confirmación estén siempre a la vista. */
function BarraGuardar({ subiendo }: { subiendo: boolean }) {
  const { estado, pendiente } = useFormulario();
  return (
    <div className="sticky bottom-20 z-10 flex flex-wrap items-center gap-3 rounded-panel border border-linea bg-white/92 p-3 shadow-alto backdrop-blur lg:bottom-4">
      <Boton type="submit" variante="oro" disabled={pendiente || subiendo}>{subiendo ? "Espera a que suba la foto" : pendiente ? "Guardando…" : "Guardar ajustes"}</Boton>
      {estado?.mensaje && !pendiente ? <Mensaje ok={estado.ok}>{estado.mensaje}</Mensaje> : <p className="px-2 text-sm text-tenue">Los cambios se publican al guardar.</p>}
    </div>
  );
}

export function Ajustes({ c, asistente, asistenteListo }: { c: Configuracion; asistente: AjustesAsistente; asistenteListo: boolean }) {
  const [subiendo, setSubiendo] = useState(false);
  const t = (k: keyof Configuracion) => (c[k] as string | null) ?? "";
  return (
    <>
      <Formulario accion={guardarAjustes} className="" sinMensaje>
        <Bloque titulo="Congregación">
          <Campo className="ancho" etiqueta="Nombre" nombre="nombre_congregacion" defaultValue={t("nombre_congregacion")} opcional />
          <Campo como="textarea" className="ancho" etiqueta="Presentación" nombre="presentacion" rows={5} defaultValue={t("presentacion")} opcional ayuda="Aparece en el inicio y en La iglesia." />
          <Campo como="textarea" className="ancho" etiqueta="Horarios" nombre="horarios" rows={4} defaultValue={t("horarios")} opcional ayuda="Un horario por línea." />
        </Bloque>
        <Bloque titulo="Contacto">
          <Campo className="ancho" etiqueta="Dirección" nombre="direccion" defaultValue={t("direccion")} opcional />
          <Campo className="ancho" etiqueta="Enlace del mapa" nombre="mapa_url" type="url" placeholder="https://" defaultValue={t("mapa_url")} opcional />
          <Campo etiqueta="Teléfono" nombre="telefono" type="tel" defaultValue={t("telefono")} opcional />
          <Campo etiqueta="WhatsApp" nombre="whatsapp" type="tel" defaultValue={t("whatsapp")} opcional ayuda="Con código de país, por ejemplo +52." />
          <Campo className="ancho" etiqueta="Correo" nombre="correo" type="email" defaultValue={t("correo")} opcional />
        </Bloque>
        <Bloque titulo="Pastor">
          <Campo className="ancho" etiqueta="Nombre" nombre="pastor_nombre" defaultValue={t("pastor_nombre")} opcional />
          <Campo como="textarea" className="ancho" etiqueta="Mensaje de bienvenida" nombre="pastor_mensaje" rows={7} defaultValue={t("pastor_mensaje")} opcional />
          <div className="ancho"><CampoArchivo etiqueta="Fotografía" bucket="imagenes" campo="pastor_foto" acepta="image/jpeg,image/png,image/webp" ayuda="JPG, PNG o WebP vertical de hasta 5 MB." inicial={{ ruta: c.pastor_foto, nombre: "Fotografía actual" }} alCambiar={setSubiendo} /></div>
        </Bloque>
        <Bloque titulo="Redes y transmisión">
          <Campo className="ancho" etiqueta="Facebook" nombre="facebook_url" type="url" placeholder="https://" defaultValue={t("facebook_url")} opcional />
          <Campo className="ancho" etiqueta="YouTube" nombre="youtube_url" type="url" placeholder="https://" defaultValue={t("youtube_url")} opcional />
          <Campo className="ancho" etiqueta="Instagram" nombre="instagram_url" type="url" placeholder="https://" defaultValue={t("instagram_url")} opcional />
          <Campo className="ancho" etiqueta="Enlace de la transmisión" nombre="transmision_url" type="url" placeholder="https://" defaultValue={t("transmision_url")} opcional ayuda="El video en vivo de YouTube o Facebook." />
          <div className="ancho"><Casilla nombre="en_vivo" defaultChecked={c.en_vivo} etiqueta="Estamos transmitiendo ahora" ayuda="Muestra el aviso En vivo en todo el sitio. Desactívalo al terminar." /></div>
        </Bloque>
        <Bloque titulo="Versículo destacado">
          <Campo como="textarea" className="ancho" etiqueta="Texto" nombre="versiculo_texto" rows={3} defaultValue={c.versiculo_texto} required />
          <Campo etiqueta="Cita" nombre="versiculo_cita" defaultValue={c.versiculo_cita} required />
        </Bloque>
        <Bloque titulo="Registros">
          <div className="ancho"><Casilla nombre="aprobar_registros" defaultChecked={c.aprobar_registros} etiqueta="Aprobar cada cuenta nueva" ayuda="Recomendado. Si lo desactivas, cualquiera que confirme su correo entra al portal." /></div>
        </Bloque>
        <BarraGuardar subiendo={subiendo} />
      </Formulario>
      <Formulario accion={guardarAsistente} className="mt-10" sinMensaje>
        <Bloque titulo="Asistente">
          <p className="ancho text-tenue">{asistenteListo ? "El chat con inteligencia artificial está conectado. Estos cambios se guardan aparte." : "El chat todavía no está conectado al servicio de inteligencia artificial. Puedes dejar todo preparado desde ahora."}</p>
          <div className="ancho"><Casilla nombre="activo" defaultChecked={asistente.activo} etiqueta="Permitir que los miembros lo usen" ayuda="Desactívalo para ponerlo en pausa." /></div>
          <Campo etiqueta="Preguntas por persona al día" nombre="limite_diario" type="number" inputMode="numeric" min={1} max={200} defaultValue={asistente.limite_diario} required ayuda="La cuota gratis del día se reparte entre toda la congregación." />
          <Campo como="textarea" className="ancho" etiqueta="Lo que debe saber de la iglesia" nombre="notas" rows={8} maxLength={6000} defaultValue={asistente.notas ?? ""} opcional ayuda="Por ejemplo: creencias de la congregación, ministerios, responsables de cada grupo o respuestas a preguntas frecuentes. Se lo dirá a cualquier miembro: no escribas nada privado." />
          <div className="ancho flex flex-wrap items-center gap-3"><Enviar enviando="Guardando…">Guardar asistente</Enviar><AvisoGuardado /></div>
        </Bloque>
      </Formulario>
      <section className="grid gap-6 border-t border-linea py-10 lg:grid-cols-[14rem_1fr] lg:gap-12">
        <h2 className="text-2xl text-marino">Contenido de ejemplo</h2>
        <div className="max-w-2xl"><p className="mb-5">El sitio se entrega con eventos, predicaciones y textos marcados como “Ejemplo”. Bórralos cuando tengas contenido propio. Lo que hayas editado se conserva.</p><BotonConfirmar pregunta="¿Borrar todos los ejemplos?" confirmar="Sí, borrar" accion={borrarEjemplos}>Borrar contenido de ejemplo</BotonConfirmar></div>
      </section>
    </>
  );
}
