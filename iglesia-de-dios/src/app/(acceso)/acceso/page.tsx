import type { Metadata } from "next";
import { Suspense } from "react";
import { FormularioAcceso } from "@/components/portal/formularios-cuenta";
import { Cargando } from "@/components/ui/piezas";

export const metadata: Metadata = { title: "Entrar a Mi Iglesia" };

export default function Pagina() {
  return (
    <>
      <h1 className="titulo-l text-marino">Entrar a Mi Iglesia</h1>
      <p className="mb-8 mt-3 text-tenue">Avisos, calendario, estudios y oración de tu congregación.</p>
      <Suspense fallback={<Cargando />}><FormularioAcceso /></Suspense>
    </>
  );
}
