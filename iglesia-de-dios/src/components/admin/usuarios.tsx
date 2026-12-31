"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { useAccion } from "@/components/ui/avisos";
import { Boton } from "@/components/ui/boton";
import { BotonConfirmar } from "@/components/ui/confirmar";
import { Etiqueta } from "@/components/ui/piezas";
import { actualizarUsuario, eliminarUsuario } from "@/lib/acciones/admin";
import { fechaCorta } from "@/lib/fechas";
import { normalizar } from "@/lib/texto";
import { ROLES, type EstadoCuenta, type Perfil } from "@/lib/tipos";

const ESTADOS: Record<EstadoCuenta, { texto: string; tono: "oro" | "bien" | "alerta" }> = {
  pendiente: { texto: "Por aprobar", tono: "oro" }, activo: { texto: "Activa", tono: "bien" }, suspendido: { texto: "Suspendida", tono: "alerta" },
};

function FilaUsuario({ u, yo }: { u: Perfil; yo: boolean }) {
  const { pendiente, ejecutar } = useAccion();
  const cambiar = (rol: string, estado: string) => ejecutar(() => actualizarUsuario(u.id, rol, estado));
  return (
    <li className="flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4 sm:px-6">
      <div className="min-w-0 flex-1 basis-64">
        <p className="flex flex-wrap items-center gap-2 font-bold text-marino">{u.nombre} {yo && <span className="font-normal text-tenue">(tú)</span>} <Etiqueta tono={ESTADOS[u.estado].tono}>{ESTADOS[u.estado].texto}</Etiqueta></p>
        <p className="[overflow-wrap:anywhere] text-sm text-tenue">{u.correo}{u.telefono ? `, ${u.telefono}` : ""}. Desde el {fechaCorta(u.creado_en)}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <label>
          <span className="sr-only">Rol de {u.nombre}</span>
          <select value={u.rol} disabled={pendiente} onChange={(e) => cambiar(e.target.value, u.estado)} className="min-h-10 rounded-full border border-[#aebccb] pl-4 pr-10 text-sm">
            {Object.entries(ROLES).map(([k, t]) => <option key={k} value={k}>{t}</option>)}
          </select>
        </label>
        {u.estado === "activo"
          ? <Boton variante="suave" tamano="s" disabled={pendiente || yo} onClick={() => cambiar(u.rol, "suspendido")}>Suspender</Boton>
          : <Boton tamano="s" disabled={pendiente} onClick={() => cambiar(u.rol, "activo")}>{u.estado === "pendiente" ? "Aprobar" : "Reactivar"}</Boton>}
        {!yo && <BotonConfirmar pregunta="¿Borrar la cuenta y sus datos?" accion={() => eliminarUsuario(u.id)}>Eliminar</BotonConfirmar>}
      </div>
    </li>
  );
}

export function ListaUsuarios({ usuarios, yo, estadoInicial }: { usuarios: Perfil[]; yo: string; estadoInicial: EstadoCuenta | "" }) {
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState<EstadoCuenta | "">(estadoInicial);
  const lista = usuarios.filter((u) => (!estado || u.estado === estado) && normalizar(`${u.nombre} ${u.correo}`).includes(normalizar(busqueda)));
  return (
    <>
      <div className="mb-5 flex flex-wrap gap-3">
        <label className="relative min-w-56 flex-1">
          <span className="sr-only">Buscar usuarios</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-tenue" aria-hidden />
          <input type="search" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Busca por nombre o correo" className="min-h-12 w-full rounded-full border border-[#aebccb] bg-white pl-12 pr-5 text-base focus:outline-2 focus:outline-oro" />
        </label>
        <label>
          <span className="sr-only">Estado</span>
          <select value={estado} onChange={(e) => setEstado(e.target.value as EstadoCuenta | "")} className="min-h-12 rounded-full border border-[#aebccb] pl-5 pr-10 text-base">
            <option value="">Todas las cuentas</option><option value="pendiente">Por aprobar</option><option value="activo">Activas</option><option value="suspendido">Suspendidas</option>
          </select>
        </label>
      </div>
      {lista.length ? <ul className="divide-y divide-linea rounded-panel bg-white shadow-panel">{lista.map((u) => <FilaUsuario key={u.id} u={u} yo={u.id === yo} />)}</ul>
        : <p className="py-8 text-lg">{estado === "pendiente" && !busqueda ? "No hay cuentas esperando aprobación." : "No hay cuentas que coincidan."}</p>}
    </>
  );
}
