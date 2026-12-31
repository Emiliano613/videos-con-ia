import type { Metadata } from "next";
import { ListaUsuarios } from "@/components/admin/usuarios";
import { EncabezadoPagina } from "@/components/ui/piezas";
import { exigirRol } from "@/lib/sesion";
import { crearCliente } from "@/lib/supabase/servidor";
import type { Perfil } from "@/lib/tipos";

export const metadata: Metadata = { title: "Usuarios" };

const PERMISOS = [
  ["Miembro", "Usa el portal: avisos, biblioteca, oración y testimonios."],
  ["Líder de oración", "Además, lee y responde las peticiones compartidas."],
  ["Editor", "Además de miembro, publica contenido y revisa testimonios. No ve peticiones."],
  ["Administrador", "Todo lo anterior, más usuarios y ajustes."],
];

export default async function Usuarios({ searchParams }: { searchParams: Promise<{ estado?: string }> }) {
  const yo = await exigirRol("admin");
  const { estado } = await searchParams;
  const { data, error } = await (await crearCliente()).from("perfiles").select("id, nombre, correo, telefono, acerca, rol, estado, creado_en").order("creado_en", { ascending: false }).limit(1000);
  if (error) throw new Error(`No se pudieron cargar los usuarios: ${error.message}`);
  return (
    <>
      <EncabezadoPagina titulo="Usuarios">Aprueba cuentas nuevas y decide qué puede hacer cada persona.</EncabezadoPagina>
      <ListaUsuarios key={estado} usuarios={data as Perfil[]} yo={yo.id} estadoInicial={estado === "pendiente" ? "pendiente" : ""} />
      <section className="mt-12">
        <h2 className="mb-2 text-2xl text-marino">Qué permite cada rol</h2>
        <dl className="max-w-3xl divide-y divide-linea">{PERMISOS.map(([r, t]) => <div key={r} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]"><dt className="font-bold text-marino">{r}</dt><dd>{t}</dd></div>)}</dl>
      </section>
    </>
  );
}
