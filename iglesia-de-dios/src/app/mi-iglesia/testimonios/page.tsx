import type { Metadata } from "next";
import { MisTestimonios, NuevoTestimonio } from "@/components/portal/testimonios";
import { Ejemplo, EncabezadoPagina, Vacio } from "@/components/ui/piezas";
import { misTestimonios, testimoniosPublicados } from "@/lib/datos/miembro";
import { fechaMedia } from "@/lib/fechas";
import { exigirMiembro } from "@/lib/sesion";

export const metadata: Metadata = { title: "Testimonios" };

export default async function Testimonios() {
  const perfil = await exigirMiembro();
  const [publicados, propios] = await Promise.all([testimoniosPublicados(), misTestimonios(perfil.id)]);
  return (
    <>
      <EncabezadoPagina titulo="Testimonios">Lo que Dios ha hecho en la vida de los hermanos. Solo lo ven los miembros.</EncabezadoPagina>
      <div className="grid items-start gap-12 xl:grid-cols-[1.2fr_1fr]">
        <section aria-label="Testimonios publicados">
          {publicados.length ? (
            <ul className="space-y-10">
              {publicados.map((t) => (
                <li key={t.id} className="border-t-2 border-oro pt-6">
                  <h2 className="titulo-m text-marino">{t.titulo}</h2>
                  <p className="mt-3 whitespace-pre-line text-lg">{t.contenido}</p>
                  <p className="mt-4 flex flex-wrap items-center gap-3 text-tenue">{t.autor_nombre}, {fechaMedia(t.creado_en)} <Ejemplo si={t.es_ejemplo} /></p>
                </li>
              ))}
            </ul>
          ) : <Vacio titulo="Todavía no hay testimonios"><p>El tuyo puede ser el primero que anime a la congregación.</p></Vacio>}
        </section>
        <div className="space-y-10"><NuevoTestimonio /><MisTestimonios lista={propios} /></div>
      </div>
    </>
  );
}
