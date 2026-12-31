"use client";

import { Boton, EnlaceBoton } from "@/components/ui/boton";

export default function ErrorGeneral({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="contenido" className="contenedor my-auto py-24">
      <h1 className="titulo-l max-w-[16ch] text-marino">No pudimos cargar esta página</h1>
      <p className="mt-5 max-w-lg text-lg text-tenue">Puede ser una falla pasajera de conexión. Vuelve a intentarlo en un momento.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Boton onClick={reset}>Reintentar</Boton><EnlaceBoton href="/" variante="linea">Ir al inicio</EnlaceBoton></div>
    </main>
  );
}
