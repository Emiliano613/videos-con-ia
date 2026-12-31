import type { Metadata } from "next";
import { Suspense } from "react";
import { Calendario } from "@/components/contenido/calendario";
import { Cabecera } from "@/components/sitio/cabecera";
import { Cargando } from "@/components/ui/piezas";
import { obtenerEventos, obtenerHoy } from "@/lib/datos/publico";
import { FOTOS } from "@/lib/fotos";

export const metadata: Metadata = { title: "Eventos", description: "Calendario de cultos, reuniones, campañas, ayunos, conferencias y actividades especiales." };

export default async function Eventos() {
  const [eventos, hoy] = await Promise.all([obtenerEventos(), obtenerHoy()]);
  return (
    <>
      <Cabecera titulo="Calendario de actividades" foto={FOTOS.valle}>Cultos, reuniones, campañas, ayunos, conferencias y actividades especiales. Abre cualquiera para ver sus detalles y guardarla en tu calendario.</Cabecera>
      <div className="contenedor py-14 sm:py-20"><Suspense fallback={<Cargando texto="Abriendo el calendario" />}><Calendario eventos={eventos} hoy={hoy.clave} /></Suspense></div>
    </>
  );
}
