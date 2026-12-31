import Link from "next/link";
import { redirect } from "next/navigation";
import { BarrasDiarias } from "@/components/admin/grafica";
import { EncabezadoPagina } from "@/components/ui/piezas";
import { fechaCorta } from "@/lib/fechas";
import { exigirRol } from "@/lib/sesion";
import { crearCliente } from "@/lib/supabase/servidor";
import type { Estadisticas } from "@/lib/tipos";

export default async function Resumen() {
  const perfil = await exigirRol("lider", "editor", "admin");
  if (perfil.rol === "lider") redirect("/admin/peticiones");
  const { data, error } = await (await crearCliente()).rpc("estadisticas");
  if (error) throw new Error(`No se pudieron cargar las estadísticas: ${error.message}`);
  const e = data as Estadisticas;
  const esAdmin = perfil.rol === "admin";

  const tareas = [
    esAdmin && e.cuentas_pendientes > 0 && { href: "/admin/usuarios?estado=pendiente", n: e.cuentas_pendientes, texto: e.cuentas_pendientes === 1 ? "cuenta por aprobar" : "cuentas por aprobar" },
    e.testimonios_pendientes > 0 && { href: "/admin/testimonios", n: e.testimonios_pendientes, texto: e.testimonios_pendientes === 1 ? "testimonio por revisar" : "testimonios por revisar" },
    esAdmin && e.peticiones_compartidas > 0 && { href: "/admin/peticiones", n: e.peticiones_compartidas, texto: e.peticiones_compartidas === 1 ? "petición de oración abierta" : "peticiones de oración abiertas" },
  ].filter((t) => !!t);
  const cifras = [["Miembros activos", e.miembros_activos], ["Eventos próximos", e.eventos_proximos], ["Predicaciones", e.predicaciones], ["Documentos", e.documentos]] as const;
  const serie = (k: "visitas" | "predicaciones" | "descargas") => e.uso_diario.map((d) => ({ dia: d.dia, valor: d[k] }));

  return (
    <>
      <EncabezadoPagina titulo="Resumen">Lo que necesita atención y cómo se está usando el sitio.</EncabezadoPagina>
      <section aria-label="Pendientes" className="mb-12">
        {tareas.length ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tareas.map((t) => (
              <li key={t.href}><Link href={t.href} className="group flex items-center gap-4 rounded-panel bg-marino p-5 text-white transition-colors hover:bg-acero"><span className="font-titulo text-5xl leading-none text-oro">{t.n}</span><span className="font-bold leading-snug underline-offset-4 group-hover:underline">{t.texto}</span></Link></li>
            ))}
          </ul>
        ) : <p className="rounded-panel bg-white p-5 shadow-panel">Todo al día. No hay cuentas, testimonios ni peticiones esperando respuesta.</p>}
      </section>
      <dl className="mb-12 grid grid-cols-2 gap-y-8 border-y border-linea py-8 lg:grid-cols-4">
        {cifras.map(([t, n]) => <div key={t} className="flex flex-col-reverse"><dt className="text-tenue">{t}</dt><dd className="font-titulo text-5xl text-marino">{n}</dd></div>)}
      </dl>
      <h2 className="mb-5 text-2xl text-marino">Uso en los últimos 30 días</h2>
      <div className="grid gap-5 xl:grid-cols-3">
        <BarrasDiarias titulo="Visitas a Mi Iglesia" unidad={["visita", "visitas"]} datos={serie("visitas")} />
        <BarrasDiarias titulo="Predicaciones reproducidas" unidad={["reproducción", "reproducciones"]} datos={serie("predicaciones")} />
        <BarrasDiarias titulo="Archivos descargados" unidad={["descarga", "descargas"]} datos={serie("descargas")} />
      </div>
      <details className="mt-5">
        <summary className="inline-flex min-h-11 items-center font-bold text-acero underline-offset-4 hover:underline">Ver los datos en tabla</summary>
        <div className="mt-3 max-h-96 overflow-auto rounded-panel bg-white shadow-panel">
          <table className="w-full text-sm tabular-nums">
            <thead className="sticky top-0 bg-cielo text-left text-marino"><tr>{["Día", "Visitas", "Reproducciones", "Descargas"].map((t) => <th key={t} className="px-5 py-3">{t}</th>)}</tr></thead>
            <tbody className="divide-y divide-linea">{e.uso_diario.toReversed().map((d) => <tr key={d.dia}><td className="px-5 py-2.5">{fechaCorta(d.dia)}</td><td className="px-5">{d.visitas}</td><td className="px-5">{d.predicaciones}</td><td className="px-5">{d.descargas}</td></tr>)}</tbody>
          </table>
        </div>
      </details>
      <section className="mt-12">
        <h2 className="mb-3 text-2xl text-marino">Predicaciones más reproducidas</h2>
        {e.mas_vistas.length ? (
          <ol className="max-w-2xl divide-y divide-linea">{e.mas_vistas.map((m) => <li key={m.titulo} className="flex justify-between gap-6 py-3"><span className="font-medium">{m.titulo}</span><span className="text-tenue">{m.total}</span></li>)}</ol>
        ) : <p className="text-tenue">Todavía no hay reproducciones este mes.</p>}
      </section>
      <p className="mt-12 text-sm text-tenue">Estas cifras son totales. El sitio no registra qué hizo cada persona.</p>
    </>
  );
}
