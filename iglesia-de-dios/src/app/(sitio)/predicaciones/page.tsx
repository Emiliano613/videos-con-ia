import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ArchivoPredicaciones } from "@/components/contenido/predicaciones";
import { IconoRed } from "@/components/marca/redes";
import { Cabecera } from "@/components/sitio/cabecera";
import { claseBoton } from "@/components/ui/boton";
import { obtenerConfiguracion, obtenerPredicaciones } from "@/lib/datos/publico";
import { FOTOS } from "@/lib/fotos";
import { leerVideo } from "@/lib/video";

export const metadata: Metadata = { title: "Predicaciones", description: "Mensajes recientes, archivo de predicaciones y transmisiones en vivo." };

export default async function Predicaciones() {
  const [c, lista] = await Promise.all([obtenerConfiguracion(), obtenerPredicaciones()]);
  const directo = c.en_vivo ? leerVideo(c.transmision_url) : null;
  const canales = [["YouTube", c.youtube_url], ["Facebook", c.facebook_url]] as const;
  const hayCanales = canales.some(([, u]) => u);
  return (
    <>
      <Cabecera titulo="Predicaciones y transmisiones" foto={FOTOS.adoracion}>Escucha los mensajes recientes o busca en el archivo.</Cabecera>
      <section id="en-vivo" className="border-b border-linea bg-niebla">
        <div className="contenedor flex flex-wrap items-center justify-between gap-6 py-10">
          <div>
            <h2 className="titulo-m flex items-center gap-3 text-marino">{c.en_vivo && <span aria-hidden className="size-3 animate-[pulso_1.6s_ease-in-out_infinite] rounded-full bg-[#d9363e]" />}{c.en_vivo ? "Estamos en vivo" : "Transmisiones"}</h2>
            <p className="mt-1 text-tenue">{c.en_vivo ? "Únete a la congregación desde donde estés." : hayCanales || c.transmision_url ? "Ahora no estamos en vivo. Puedes seguir nuestros canales." : "Los canales de transmisión están por confirmar."}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {c.en_vivo && c.transmision_url && !directo && <a href={c.transmision_url} target="_blank" rel="noopener noreferrer" className={claseBoton({ variante: "oro" })}>Ver la transmisión <ArrowUpRight className="size-4" aria-hidden /></a>}
            {canales.map(([red, url]) => url && <a key={red} href={url} target="_blank" rel="noopener noreferrer" className={claseBoton({ variante: "linea" })}><IconoRed red={red} className="size-5" /> {red}</a>)}
          </div>
          {directo && <iframe src={directo.insertar} title="Transmisión en vivo" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="aspect-video w-full rounded-panel border-0 bg-noche" />}
        </div>
      </section>
      <section className="contenedor py-14 sm:py-20">
        <h2 className="titulo-m mb-6 text-marino">Archivo de mensajes</h2>
        <ArchivoPredicaciones lista={lista} base="/predicaciones" />
      </section>
    </>
  );
}
