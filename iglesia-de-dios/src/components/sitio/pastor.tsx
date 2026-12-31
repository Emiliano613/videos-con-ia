import { UserRound } from "lucide-react";
import Image from "next/image";
import { Ejemplo } from "@/components/ui/piezas";
import { SUPABASE_URL } from "@/lib/entorno";
import type { Configuracion } from "@/lib/tipos";

const CARTA_EJEMPLO = `Bienvenido a esta casa. Si llegaste por primera vez, queremos que te sientas en familia; si llevas años caminando con nosotros, gracias por seguir aquí.

Nuestro deseo es sencillo: conocer más a Cristo y crecer juntos en Él. En este sitio encontrarás lo necesario para acompañarnos durante la semana, y en la congregación, hermanos dispuestos a orar contigo.`;

export function Pastor({ c }: { c: Configuracion }) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
      <div className="relative mx-auto w-full max-w-[13rem] md:max-w-none">
        <div aria-hidden className="absolute -inset-3 rounded-[50%] border border-oro/60" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-[50%] bg-cielo">
          {c.pastor_foto ? (
            <Image src={`${SUPABASE_URL}/storage/v1/object/public/imagenes/${c.pastor_foto}`} alt={c.pastor_nombre ? `Retrato de ${c.pastor_nombre}` : "Retrato del pastor"} fill sizes="(min-width: 768px) 22rem, 20rem" className="object-cover" />
          ) : (
            <div className="grid h-full place-content-center justify-items-center gap-2 text-acero"><UserRound className="size-14" strokeWidth={1.2} aria-hidden /><span className="text-sm">Fotografía por confirmar</span></div>
          )}
        </div>
      </div>
      <div className="max-w-2xl">
        <h2 className="titulo-l text-marino">Unas palabras de bienvenida</h2>
        {!c.pastor_mensaje && <Ejemplo className="mt-5 text-tenue" />}
        <p className="mt-5 whitespace-pre-line font-titulo text-[1.35rem] leading-relaxed">{c.pastor_mensaje ?? CARTA_EJEMPLO}</p>
        <p className="mt-7 border-t border-linea pt-5"><span className="block text-lg font-bold text-marino">{c.pastor_nombre ?? "Nombre por confirmar"}</span><span className="text-tenue">Pastor de la congregación</span></p>
      </div>
    </div>
  );
}
