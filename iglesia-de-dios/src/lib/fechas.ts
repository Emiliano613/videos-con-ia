import { ZONA_HORARIA } from "@/lib/entorno";

const formato = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("es-MX", { timeZone: ZONA_HORARIA, ...o });

const F = {
  dia: formato({ day: "numeric" }),
  mesCorto: formato({ month: "short" }),
  semana: formato({ weekday: "long" }),
  larga: formato({ weekday: "long", day: "numeric", month: "long" }),
  media: formato({ day: "numeric", month: "long", year: "numeric" }),
  corta: formato({ day: "numeric", month: "short", year: "numeric" }),
  hora: formato({ hour: "numeric", minute: "2-digit", hour12: true }),
  mesAnio: new Intl.DateTimeFormat("es-MX", { month: "long", year: "numeric", timeZone: "UTC" }),
};

/** Las columnas "date" llegan como AAAA-MM-DD; se fijan a mediodía UTC para que no cambien de día. */
const aFecha = (v: string) => new Date(/^\d{4}-\d{2}-\d{2}$/.test(v) ? `${v}T18:00:00Z` : v);

export const fechaDia = (v: string) => F.dia.format(aFecha(v));
export const fechaMesCorto = (v: string) => F.mesCorto.format(aFecha(v)).replace(".", "");
export const fechaSemana = (v: string) => F.semana.format(aFecha(v));
export const fechaLarga = (v: string) => F.larga.format(aFecha(v));
export const fechaMedia = (v: string) => F.media.format(aFecha(v));
export const fechaCorta = (v: string) => F.corta.format(aFecha(v));
export const hora = (v: string) => F.hora.format(aFecha(v));
export const mesAnio = (anio: number, mes: number) => F.mesAnio.format(new Date(Date.UTC(anio, mes, 15)));

/** AAAA-MM-DD en la zona horaria de la iglesia. */
export const claveDia = (v: string | Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: ZONA_HORARIA, year: "numeric", month: "2-digit", day: "2-digit" }).format(
    typeof v === "string" ? aFecha(v) : v,
  );

/** Horario legible de un evento: "7:00 p.m. a 9:00 p.m." o "Todo el día". */
export function horario(e: { inicio: string; fin: string | null; todo_el_dia: boolean }) {
  if (e.todo_el_dia) return "Todo el día";
  if (!e.fin) return hora(e.inicio);
  return claveDia(e.inicio) === claveDia(e.fin)
    ? `${hora(e.inicio)} a ${hora(e.fin)}`
    : `${hora(e.inicio)} hasta el ${fechaLarga(e.fin)}, ${hora(e.fin)}`;
}

/** Instante ISO → valor de <input type="datetime-local"> en la zona de la iglesia. */
export function aCampoLocal(iso: string) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: ZONA_HORARIA, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    })
      .formatToParts(new Date(iso))
      .map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

/** Valor de <input type="datetime-local"> capturado en la zona de la iglesia → instante ISO. */
export function desdeCampoLocal(local: string) {
  const supuesto = new Date(`${local}:00Z`).getTime();
  const desfase = (t: number) => new Date(`${aCampoLocal(new Date(t).toISOString())}:00Z`).getTime() - t;
  let t = supuesto - desfase(supuesto);
  t = supuesto - desfase(t); // segunda pasada por si el primer cálculo cruzó un cambio de horario
  return new Date(t).toISOString();
}

/** Matriz de semanas de un mes, de domingo a sábado: el sábado siempre ocupa la séptima columna. */
export function semanasDelMes(anio: number, mes: number) {
  const primero = new Date(Date.UTC(anio, mes, 1));
  const inicio = new Date(primero);
  inicio.setUTCDate(1 - primero.getUTCDay());
  const total = Math.ceil((primero.getUTCDay() + new Date(Date.UTC(anio, mes + 1, 0)).getUTCDate()) / 7) * 7;
  const dias = Array.from({ length: total }, (_, i) => {
    const d = new Date(inicio);
    d.setUTCDate(inicio.getUTCDate() + i);
    return { clave: d.toISOString().slice(0, 10), numero: d.getUTCDate(), delMes: d.getUTCMonth() === mes };
  });
  return Array.from({ length: total / 7 }, (_, i) => dias.slice(i * 7, i * 7 + 7));
}

/** Los siete días (domingo a sábado) de la semana que contiene la fecha dada. */
export function semanaDe(clave: string) {
  const base = new Date(`${clave}T12:00:00Z`);
  base.setUTCDate(base.getUTCDate() - base.getUTCDay());
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(base);
    d.setUTCDate(base.getUTCDate() + i);
    return d.toISOString().slice(0, 10);
  });
}

export const DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
