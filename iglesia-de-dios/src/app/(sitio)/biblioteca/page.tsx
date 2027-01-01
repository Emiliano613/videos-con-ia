import type { Metadata } from "next";
import { Biblioteca } from "@/components/contenido/biblioteca";
import { Cabecera } from "@/components/sitio/cabecera";
import { EnlaceBoton } from "@/components/ui/boton";
import { obtenerDocumentos } from "@/lib/datos/publico";
import { FOTOS } from "@/lib/fotos";

export const metadata: Metadata = { title: "Biblioteca", description: "Estudios, reflexiones y recursos para cada grupo de la iglesia: párvulos, adolescentes, jóvenes, varones, femenil y adultos mayores." };

export default async function PaginaBiblioteca() {
  return (
    <>
      <Cabecera titulo="Biblioteca" foto={FOTOS.biblia}>Estudios, reflexiones y recursos para cada grupo de la iglesia. Elige el tuyo.</Cabecera>
      <div className="contenedor py-14 sm:py-20">
        <Biblioteca documentos={await obtenerDocumentos()} base="/biblioteca" />
        <aside className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-panel bg-niebla p-8">
          <div className="max-w-xl"><h2 className="text-2xl text-marino">Hay más material para miembros</h2><p className="mt-1 text-tenue">Entra a Mi Iglesia para ver las guías y documentos internos de la congregación.</p></div>
          <EnlaceBoton href="/mi-iglesia/biblioteca">Entrar a Mi Iglesia</EnlaceBoton>
        </aside>
      </div>
    </>
  );
}
