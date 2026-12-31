"use client";

import { Campo, Enviar, Formulario } from "@/components/ui/formulario";
import { eliminarCuenta, guardarPerfil } from "@/lib/acciones/cuenta";
import type { Perfil } from "@/lib/tipos";

export function FormularioPerfil({ p }: { p: Perfil }) {
  return (
    <Formulario accion={guardarPerfil}>
      <Campo etiqueta="Nombre completo" nombre="nombre" defaultValue={p.nombre} autoComplete="name" required />
      <Campo etiqueta="Teléfono" opcional nombre="telefono" type="tel" defaultValue={p.telefono ?? ""} autoComplete="tel" ayuda="Solo lo ven los administradores." />
      <Campo como="textarea" etiqueta="Acerca de ti" opcional nombre="acerca" rows={3} maxLength={500} defaultValue={p.acerca ?? ""} ayuda="Por ejemplo, el ministerio en el que sirves." />
      <Enviar enviando="Guardando…">Guardar perfil</Enviar>
    </Formulario>
  );
}

export function EliminarCuenta() {
  return (
    <Formulario accion={eliminarCuenta}>
      <Campo etiqueta="Escribe ELIMINAR para confirmar" nombre="confirmar" autoComplete="off" autoCapitalize="characters" />
      <Enviar variante="peligro" enviando="Eliminando…">Eliminar mi cuenta y mis datos</Enviar>
    </Formulario>
  );
}
