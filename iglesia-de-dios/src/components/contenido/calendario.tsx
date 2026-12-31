"use client";

import { CalendarPlus, ChevronLeft, ChevronRight, Clock, ExternalLink, MapPin } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { IconoEvento } from "@/components/contenido/icono-evento";
import { Boton, claseBoton } from "@/components/ui/boton";
import { Dialogo } from "@/components/ui/dialogo";
import { Ejemplo, Etiqueta } from "@/components/ui/piezas";
import { DIAS, claveDia, fechaDia, fechaLarga, fechaSemana, horario, mesAnio, semanasDelMes } from "@/lib/fechas";
import { descargarIcs } from "@/lib/ics";
import { TIPOS_EVENTO, type Evento, type TipoEvento } from "@/lib/tipos";

const TIPOS = Object.entries(TIPOS_EVENTO) as [TipoEvento, string][];

/** Días (AAAA-MM-DD) que ocupa un evento, para pintar campañas de varios días. */
function diasDe(e: Evento) {
  const fin = claveDia(e.fin ?? e.inicio);
  const dias: string[] = [];
  const d = new Date(`${claveDia(e.inicio)}T12:00:00Z`);
  while (dias.length < 62 && d.toISOString().slice(0, 10) <= fin) {
    dias.push(d.toISOString().slice(0, 10));
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return dias;
}

export function Calendario({ eventos, hoy }: { eventos: Evento[]; hoy: string }) {
  const pedido = useSearchParams().get("evento");
  const inicial = eventos.find((e) => e.id === pedido) ?? null;
  const [mes, setMes] = useState(() => {
    const [a, n] = (inicial ? claveDia(inicial.inicio) : hoy).split("-").map(Number);
    return { anio: a, mes: n - 1, sentido: 0 };
  });
  const [filtro, setFiltro] = useState<TipoEvento | null>(null);
  const [detalle, setDetalle] = useState<Evento | null>(inicial);
  const [abierto, setAbierto] = useState(Boolean(inicial));

  const porDia = useMemo(() => {
    const mapa = new Map<string, Evento[]>();
    for (const e of eventos) {
      if (filtro && e.tipo !== filtro) continue;
      for (const d of diasDe(e)) mapa.set(d, [...(mapa.get(d) ?? []), e]);
    }
    return mapa;
  }, [eventos, filtro]);

  const semanas = semanasDelMes(mes.anio, mes.mes);
  const prefijo = `${mes.anio}-${String(mes.mes + 1).padStart(2, "0")}`;
  const delMes = [...new Set([...porDia].filter(([d]) => d.startsWith(prefijo)).flatMap(([, l]) => l))].sort((a, b) => a.inicio.localeCompare(b.inicio));
  const mover = (n: number) => setMes((v) => {
    const d = new Date(Date.UTC(v.anio, v.mes + n, 1));
    return { anio: d.getUTCFullYear(), mes: d.getUTCMonth(), sentido: n };
  });
  const irA = (clave: string) => { const [a, n] = clave.split("-").map(Number); setMes({ anio: a, mes: n - 1, sentido: 0 }); };
  const proxima = eventos.filter((e) => (!filtro || e.tipo === filtro) && claveDia(e.fin ?? e.inicio) >= hoy).sort((a, b) => a.inicio.localeCompare(b.inicio))[0];
  const mismoDia = detalle ? (porDia.get(claveDia(detalle.inicio)) ?? []).filter((e) => e.id !== detalle.id) : [];
  const abrir = (e: Evento) => { setDetalle(e); setAbierto(true); };
  const nombreMes = mesAnio(mes.anio, mes.mes);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex w-full items-center gap-1 sm:gap-2">
          <h2 aria-live="polite" className="titulo-m min-w-0 max-sm:flex-1 sm:min-w-[9ch] text-marino first-letter:uppercase">{nombreMes}</h2>
          <button type="button" onClick={() => mover(-1)} aria-label="Mes anterior" className="grid size-11 shrink-0 sm:ml-2 place-items-center rounded-full text-marino transition-colors hover:bg-cielo"><ChevronLeft aria-hidden /></button>
          <button type="button" onClick={() => mover(1)} aria-label="Mes siguiente" className="grid size-11 shrink-0 place-items-center rounded-full text-marino transition-colors hover:bg-cielo"><ChevronRight aria-hidden /></button>
          {!hoy.startsWith(prefijo) && (
            <Boton variante="suave" tamano="s" onClick={() => irA(hoy)}>Hoy</Boton>
          )}
        </div>
      </div>

      <div role="group" aria-label="Filtrar por tipo" className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {[[null, "Todos"] as const, ...TIPOS].map(([t, nombre]) => (
          <button
            key={nombre} type="button" aria-pressed={filtro === t} onClick={() => setFiltro(t)}
            className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-linea px-4 text-sm font-medium text-tenue transition-colors hover:border-acero hover:text-marino aria-pressed:border-marino aria-pressed:bg-marino aria-pressed:text-white"
          >
            {t && <IconoEvento tipo={t} />} {nombre}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-10 xl:grid-cols-[1fr_20rem]">
        <div className="overflow-hidden rounded-panel border border-linea bg-white">
          <div className="grid grid-cols-7 border-b border-linea bg-niebla text-center text-sm font-medium text-tenue">
            {DIAS.map((d, i) => (
              <span key={d} className={`py-2.5 ${i === 6 ? "text-oro-hondo" : ""}`}><span className="md:hidden" aria-hidden>{d[0]}</span><span className="sr-only md:not-sr-only">{d}</span></span>
            ))}
          </div>
          <AnimatePresence mode="popLayout" initial={false} custom={mes.sentido}>
            <m.div
              key={prefijo}
              initial={{ opacity: 0, x: mes.sentido * 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: mes.sentido * -40 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {semanas.map((s) => (
                <div key={s[0].clave} className="grid grid-cols-7 border-b border-linea last:border-0">
                  {s.map((d, i) => {
                    const lista = porDia.get(d.clave) ?? [];
                    const esHoy = d.clave === hoy;
                    return (
                      <div key={d.clave} className={`relative min-h-14 border-r border-linea p-1.5 last:border-0 md:min-h-28 md:p-2 ${i === 6 ? "bg-oro-claro/20" : ""} ${d.delMes ? "" : "opacity-40"}`}>
                        <span aria-current={esHoy ? "date" : undefined} className={`mx-auto grid size-8 place-items-center rounded-full text-sm md:mx-0 ${esHoy ? "bg-marino font-bold text-white" : "text-tinta"}`}>{d.numero}</span>
                        {lista.length > 0 && (
                          <button type="button" onClick={() => abrir(lista[0])} aria-label={`${lista.length === 1 ? lista[0].titulo : `${lista.length} actividades`}, ${fechaLarga(d.clave)}`} className="absolute inset-0 flex items-end justify-center pb-1.5 md:hidden">
                            <span className="flex gap-1">{lista.slice(0, 3).map((e) => <span key={e.id} className="size-1.5 rounded-full bg-oro-hondo" />)}</span>
                          </button>
                        )}
                        <ul className="mt-1 hidden space-y-1 md:block">
                          {lista.slice(0, 2).map((e) => (
                            <li key={e.id}>
                              <button type="button" onClick={() => abrir(e)} title={e.titulo} className="flex min-h-10 w-full items-center gap-1.5 rounded-md bg-marino px-1.5 py-1 text-left text-xs leading-tight text-white transition-colors hover:bg-acero">
                                <IconoEvento tipo={e.tipo} className="hidden size-3.5 shrink-0 text-oro 2xl:block" /><span className="line-clamp-2 [overflow-wrap:anywhere]">{e.titulo}</span>
                              </button>
                            </li>
                          ))}
                          {lista.length > 2 && <li className="px-1 text-xs text-tenue">y {lista.length - 2} más en la agenda</li>}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              ))}
            </m.div>
          </AnimatePresence>
        </div>

        <section aria-label={`Agenda de ${nombreMes}`}>
          <h3 className="text-xl text-marino">Agenda del mes</h3>
          {delMes.length === 0 && <p className="mt-3 text-tenue">{filtro ? `No hay actividades de tipo “${TIPOS_EVENTO[filtro]}” este mes.` : "No hay actividades este mes."}</p>}
          {delMes.length === 0 && proxima && (
            <button type="button" onClick={() => { irA(claveDia(proxima.inicio)); abrir(proxima); }} className="mt-5 block w-full rounded-panel bg-cielo p-5 text-left transition-colors hover:bg-linea">
              <span className="block text-sm text-tenue">La próxima</span>
              <span className="mt-1 block font-titulo text-xl leading-snug text-marino">{proxima.titulo}</span>
              <span className="mt-1 block text-sm text-tenue first-letter:uppercase">{fechaLarga(proxima.inicio)}</span>
            </button>
          )}
          <ul className="mt-2 divide-y divide-linea">
            {delMes.map((e) => (
              <li key={e.id}>
                <button type="button" onClick={() => abrir(e)} className="group flex w-full items-start gap-4 py-4 text-left">
                  <span className="w-10 shrink-0 text-center font-titulo text-3xl leading-none text-marino">{fechaDia(e.inicio)}</span>
                  <span className="min-w-0">
                    <span className="block font-bold leading-snug text-marino underline-offset-4 group-hover:underline">{e.titulo}</span>
                    <span className="block text-sm text-tenue"><span className="capitalize">{fechaSemana(e.inicio)}</span>, {horario(e).replace("Todo", "todo")}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Dialogo abierto={abierto} alCerrar={() => setAbierto(false)} titulo="Detalle de la actividad" ancho="max-w-xl">
        {detalle && (
          <article>
            <div className="flex flex-wrap gap-2">
              <Etiqueta><IconoEvento tipo={detalle.tipo} /> {TIPOS_EVENTO[detalle.tipo]}</Etiqueta>
              {!detalle.publico && <Etiqueta tono="oro">Solo miembros</Etiqueta>}
              <Ejemplo si={detalle.es_ejemplo} />
            </div>
            <h3 className="titulo-m mt-4 text-marino">{detalle.titulo}</h3>
            <dl className="mt-5 space-y-3">
              <div className="flex gap-3"><dt><Clock className="mt-1 size-5 text-oro-hondo" aria-hidden /><span className="sr-only">Cuándo</span></dt><dd><span className="block first-letter:uppercase">{fechaLarga(detalle.inicio)}</span><span className="text-tenue">{horario(detalle)}</span></dd></div>
              <div className="flex gap-3"><dt><MapPin className="mt-1 size-5 text-oro-hondo" aria-hidden /><span className="sr-only">Dónde</span></dt><dd>{detalle.lugar ?? <span className="text-tenue">Lugar por confirmar</span>}</dd></div>
            </dl>
            {detalle.descripcion && <p className="mt-5 whitespace-pre-line">{detalle.descripcion}</p>}
            {mismoDia.length > 0 && (
              <div className="mt-6 border-t border-linea pt-4">
                <h4 className="mb-1 font-sans font-bold text-marino">También ese día</h4>
                <ul>{mismoDia.map((e) => <li key={e.id}><button type="button" onClick={() => setDetalle(e)} className="min-h-11 text-left text-marino underline decoration-oro underline-offset-4 hover:decoration-marino">{e.titulo}, {horario(e)}</button></li>)}</ul>
              </div>
            )}
            <div className="mt-7 flex flex-wrap gap-3">
              <Boton onClick={() => descargarIcs(detalle)}><CalendarPlus className="size-5" aria-hidden /> Guardar en mi calendario</Boton>
              {detalle.enlace && <a href={detalle.enlace} target="_blank" rel="noopener noreferrer" className={claseBoton({ variante: "linea" })}>Abrir enlace <ExternalLink className="size-4" aria-hidden /></a>}
            </div>
          </article>
        )}
      </Dialogo>
    </div>
  );
}
