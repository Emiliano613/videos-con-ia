import { BookOpenText, CalendarDays, HandHeart, House, Play } from "lucide-react";
import { Emblema } from "@/components/marca/logo";
import { Inclinar } from "@/components/ui/profundidad";
import { Septimo } from "@/components/ui/piezas";

/** Vista previa decorativa del portal, con profundidad real por capas. */
export function Telefono() {
  return (
    <Inclinar grados={10} reposo={-9} className="mx-auto w-[17.5rem] sm:w-[20rem]">
      <div aria-hidden className="relative rounded-[2.75rem] border border-white/30 bg-noche/85 p-3 shadow-alto [transform-style:preserve-3d]">
        <div className="overflow-hidden rounded-[2.1rem] bg-niebla text-tinta">
          <div className="fondo-noche px-5 pb-16 pt-6 text-white">
            <div className="flex items-center justify-between"><Emblema tono="blanco" className="h-6" /><span className="grid size-8 place-items-center rounded-full bg-oro text-sm font-bold text-noche">Tú</span></div>
            <p className="mt-6 text-sm text-white/75">Paz a ti</p>
            <p className="font-titulo text-2xl leading-tight">Tu iglesia, hoy</p>
          </div>
          <div className="-mt-10 space-y-3 px-4 pb-4">
            <div className="rounded-campo bg-white p-4 shadow-panel"><p className="text-xs text-tenue">Próxima actividad</p><p className="font-titulo text-lg text-marino">Culto de adoración</p><Septimo className="mt-2 text-marino" /></div>
            <div className="grid grid-cols-2 gap-3">
              {[[HandHeart, "Pedir oración"], [BookOpenText, "Estudiar"]].map(([I, t]) => { const Icono = I as typeof HandHeart; return <div key={t as string} className="rounded-campo bg-white p-4 shadow-panel"><Icono className="size-5 text-oro-hondo" /><p className="mt-3 text-sm font-bold text-marino">{t as string}</p></div>; })}
            </div>
            <div className="flex items-center gap-3 rounded-campo bg-white p-3 shadow-panel"><span className="grid size-10 place-items-center rounded-full bg-marino text-oro"><Play className="ml-0.5 size-4 fill-current" /></span><div className="flex-1"><p className="text-sm font-bold text-marino">Último mensaje</p><div className="mt-1.5 h-1 rounded-full bg-cielo"><div className="h-1 w-2/5 rounded-full bg-oro" /></div></div></div>
          </div>
          <div className="grid grid-cols-4 border-t border-linea bg-white py-3 text-tenue">
            {[House, CalendarDays, BookOpenText, HandHeart].map((I, i) => <I key={i} className={`mx-auto size-5 ${i === 0 ? "text-marino" : ""}`} />)}
          </div>
        </div>
        <div className="absolute -right-24 lg:-right-12 xl:-right-24 top-[16%] hidden rounded-campo border border-white/25 bg-marino px-4 shadow-alto py-3 text-white [transform:translateZ(70px)] sm:block"><p className="text-xs text-oro-claro">Petición de oración</p><p className="text-sm font-bold">Un líder está orando</p></div>
      </div>
    </Inclinar>
  );
}
