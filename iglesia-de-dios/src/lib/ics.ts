import type { Evento } from "@/lib/tipos";
import { claveDia } from "@/lib/fechas";

const limpio = (t: string) => t.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
const instante = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");
const dia = (clave: string, mas = 0) => {
  const d = new Date(`${clave}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + mas);
  return d.toISOString().slice(0, 10).replaceAll("-", "");
};

/** Archivo .ics compatible con Google Calendar, Apple y Outlook. */
export function crearIcs(e: Evento) {
  const fechas = e.todo_el_dia
    ? [`DTSTART;VALUE=DATE:${dia(claveDia(e.inicio))}`, `DTEND;VALUE=DATE:${dia(claveDia(e.fin ?? e.inicio), 1)}`]
    : [`DTSTART:${instante(e.inicio)}`, `DTEND:${instante(e.fin ?? new Date(new Date(e.inicio).getTime() + 3_600_000).toISOString())}`];
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Iglesia de Dios (7o dia)//Mi Iglesia//ES", "BEGIN:VEVENT",
    `UID:${e.id}@mi-iglesia`, `DTSTAMP:${instante(new Date().toISOString())}`, ...fechas, `SUMMARY:${limpio(e.titulo)}`,
    ...(e.descripcion ? [`DESCRIPTION:${limpio(e.descripcion)}`] : []),
    ...(e.lugar ? [`LOCATION:${limpio(e.lugar)}`] : []),
    ...(e.enlace ? [`URL:${e.enlace}`] : []),
    "END:VEVENT", "END:VCALENDAR", "",
  ].join("\r\n");
}

export function descargarIcs(e: Evento) {
  const url = URL.createObjectURL(new Blob([crearIcs(e)], { type: "text/calendar;charset=utf-8" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: `${e.titulo.replace(/[^\p{L}\d]+/gu, "-").toLowerCase()}.ics` });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
