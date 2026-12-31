import Link from "next/link";
import { IconoEvento } from "@/components/contenido/icono-evento";
import { Ejemplo } from "@/components/ui/piezas";
import { DIAS, claveDia, fechaDia, fechaLarga, fechaMesCorto, fechaSemana, horario, semanaDe } from "@/lib/fechas";
import { TIPOS_EVENTO, type Evento } from "@/lib/tipos";

/** La semana en siete columnas. El séptimo día, en oro. */
export function Semana({ eventos, hoy }: { eventos: Evento[]; hoy: string }) {
  return (
    <ol className="grid grid-cols-7 gap-1.5 sm:gap-3">
      {semanaDe(hoy).map((clave, i) => {
        const lista = eventos.filter((e) => claveDia(e.inicio) === clave);
        const septimo = i === 6;
        const contenido = (
          <>
            <span className="text-sm opacity-80"><span aria-hidden className="lg:hidden">{DIAS[i].slice(0, 1)}</span><span className="sr-only lg:not-sr-only">{DIAS[i]}</span></span>
            <span className="font-titulo text-[clamp(1.5rem,1rem+2vw,3rem)] leading-none">{fechaDia(clave)}</span>
            <span aria-hidden className={`mt-auto h-1.5 w-1.5 rounded-full sm:hidden ${lista.length ? "bg-current" : ""}`} />
            <span className="mt-auto hidden w-full text-left text-xs font-medium leading-tight [overflow-wrap:anywhere] sm:line-clamp-2 lg:text-sm lg:leading-snug">{lista[0]?.titulo}</span>
          </>
        );
        const clase = `flex h-28 w-full flex-col items-center gap-1.5 rounded-campo px-1 py-3 sm:h-40 sm:items-start sm:rounded-panel sm:p-4 lg:h-48 lg:p-5 ${
          septimo ? "bg-oro text-noche" : clave === hoy ? "bg-marino text-white" : clave < hoy ? "bg-niebla text-tenue" : "bg-cielo text-marino"}`;
        return (
          <li key={clave}>
            {lista.length ? (
              <Link href={`/eventos?evento=${lista[0].id}`} aria-label={`${fechaLarga(clave)}: ${lista.map((e) => e.titulo).join(", ")}`} className={`${clase} transition-transform duration-500 ease-sereno hover:-translate-y-1.5`}>{contenido}</Link>
            ) : <div className={clase} aria-current={clave === hoy ? "date" : undefined}>{contenido}</div>}
          </li>
        );
      })}
    </ol>
  );
}

export function ListaEventos({ eventos }: { eventos: Evento[] }) {
  return (
    <ul className="divide-y divide-linea border-y border-linea">
      {eventos.map((e) => (
        <li key={e.id}>
          <Link href={`/eventos?evento=${e.id}`} className="group grid grid-cols-[4.5rem_1fr] items-center gap-x-5 py-6 transition-[padding] duration-500 ease-sereno hover:pl-3 sm:grid-cols-[7rem_1fr_auto] sm:gap-x-8">
            <span className="flex items-baseline gap-2 text-marino"><span className="font-titulo text-5xl leading-none sm:text-6xl">{fechaDia(e.inicio)}</span><span className="text-tenue">{fechaMesCorto(e.inicio)}</span></span>
            <span>
              <span className="flex flex-wrap items-center gap-3"><span className="font-titulo text-2xl font-medium leading-tight text-marino sm:text-3xl">{e.titulo}</span><Ejemplo si={e.es_ejemplo} className="text-tenue" /></span>
              <span className="mt-1 block text-tenue"><span className="capitalize">{fechaSemana(e.inicio)}</span>, {horario(e).replace("Todo", "todo")}{e.lugar ? `, ${e.lugar}` : ""}</span>
            </span>
            <span className="hidden items-center gap-2 text-acero sm:flex"><IconoEvento tipo={e.tipo} className="size-5 text-oro-hondo" /> {TIPOS_EVENTO[e.tipo]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
