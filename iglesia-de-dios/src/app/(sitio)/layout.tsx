import { Suspense } from "react";
import { Encabezado } from "@/components/sitio/encabezado";
import { Pie } from "@/components/sitio/pie";
import { obtenerConfiguracion, obtenerHoy } from "@/lib/datos/publico";

export default async function LayoutSitio({ children }: { children: React.ReactNode }) {
  const [c, hoy] = await Promise.all([obtenerConfiguracion(), obtenerHoy()]);
  return (
    <>
      {/* La ruta actual de las páginas con [id] solo se conoce al recibir la petición. */}
      <Suspense fallback={<div className="h-[4.75rem]" />}><Encabezado enVivo={c.en_vivo} /></Suspense>
      <main id="contenido" className="flex-1">{children}</main>
      <Pie c={c} anio={hoy.clave.slice(0, 4)} />
    </>
  );
}
