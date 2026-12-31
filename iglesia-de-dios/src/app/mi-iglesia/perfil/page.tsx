import type { Metadata } from "next";
import { FormularioContrasena } from "@/components/portal/formularios-cuenta";
import { EliminarCuenta, FormularioPerfil } from "@/components/portal/perfil";
import { EncabezadoPagina } from "@/components/ui/piezas";
import { fechaMedia } from "@/lib/fechas";
import { exigirMiembro } from "@/lib/sesion";
import { ROLES } from "@/lib/tipos";

export const metadata: Metadata = { title: "Mi perfil" };

const bloque = "grid gap-6 border-t border-linea py-10 md:grid-cols-[16rem_1fr] md:gap-12";

export default async function PaginaPerfil() {
  const p = await exigirMiembro();
  return (
    <>
      <EncabezadoPagina titulo="Mi perfil">{p.correo}. {ROLES[p.rol]} desde el {fechaMedia(p.creado_en)}.</EncabezadoPagina>
      <section className={bloque}><h2 className="text-2xl text-marino">Tus datos</h2><div className="max-w-xl"><FormularioPerfil p={p} /></div></section>
      <section className={bloque}><h2 className="text-2xl text-marino">Contraseña</h2><div className="max-w-xl"><FormularioContrasena /></div></section>
      <section className={bloque}>
        <h2 className="text-2xl text-marino">Eliminar cuenta</h2>
        <div className="max-w-xl"><p className="mb-5">Se borran de inmediato tu perfil, tus peticiones de oración y tus testimonios. No se puede deshacer.</p><EliminarCuenta /></div>
      </section>
    </>
  );
}
