import Link from "next/link";
import type { ReactNode } from "react";

/* Muestra el formato sencillo que usa el asistente. Todo se pinta como texto de React: nunca se inserta HTML. */

const MARCAS = /(\*\*[^*\n]+\*\*|\*[^*\n]+\*|\[[^\]\n]+\]\([^()\s]+\))/;
const INTERNA = /^\/(?![/\\])[\w\-/?=&%.#]*$/;

function enLinea(texto: string): ReactNode[] {
  return texto.split(MARCAS).map((t, i) => {
    if (i % 2 === 0) return t;
    if (t.startsWith("**")) return <strong key={i} className="text-marino">{t.slice(2, -2)}</strong>;
    if (t.startsWith("*")) return <em key={i}>{t.slice(1, -1)}</em>;
    const [, nombre, destino] = /^\[(.+)\]\((.+)\)$/.exec(t)!;
    // Solo se enlazan secciones del propio sitio; cualquier otra dirección queda a la vista como texto.
    return INTERNA.test(destino)
      ? <Link key={i} href={destino} className="font-bold text-acero underline decoration-oro decoration-2 underline-offset-4 hover:text-marino">{nombre}</Link>
      : `${nombre} (${destino})`;
  });
}

type Bloque = { tipo: "p" | "h" | "ul" | "ol" | "cita"; lineas: string[]; inicio?: number };

function bloques(texto: string): Bloque[] {
  const salida: Bloque[] = [];
  const ref: { abierto: Bloque | null } = { abierto: null };
  const agregar = (tipo: Bloque["tipo"], linea: string, inicio?: number) => {
    if (ref.abierto?.tipo === tipo && tipo !== "h") ref.abierto.lineas.push(linea);
    else salida.push((ref.abierto = { tipo, lineas: [linea], inicio }));
  };
  for (const cruda of texto.replace(/\r/g, "").split("\n")) {
    const l = cruda.trim();
    let m: RegExpExecArray | null;
    if (!l) { if (ref.abierto?.tipo !== "ul" && ref.abierto?.tipo !== "ol") ref.abierto = null; }
    else if ((m = /^#{1,4}\s+(.+)/.exec(l))) agregar("h", m[1].replace(/\*\*/g, ""));
    else if ((m = /^[-*•]\s+(.+)/.exec(l))) agregar("ul", m[1]);
    else if ((m = /^(\d{1,3})[.)]\s+(.+)/.exec(l))) agregar("ol", m[2], Number(m[1]));
    else if ((m = /^>\s?(.*)/.exec(l))) agregar("cita", m[1]);
    else if (/^(-{3,}|\*{3,})$/.test(l)) ref.abierto = null;
    else agregar("p", l);
  }
  return salida;
}

export function TextoAsistente({ texto }: { texto: string }) {
  return (
    <div className="space-y-4 break-words">
      {bloques(texto).map((b, i) => {
        const items = b.lineas.map((l, j) => <li key={j} className="pl-1">{enLinea(l)}</li>);
        if (b.tipo === "h") return <h3 key={i} className="pt-2 text-xl text-marino">{enLinea(b.lineas[0])}</h3>;
        if (b.tipo === "ul") return <ul key={i} className="list-disc space-y-1.5 pl-5 marker:text-oro">{items}</ul>;
        if (b.tipo === "ol") return <ol key={i} start={b.inicio} className="list-decimal space-y-1.5 pl-6 marker:font-bold marker:text-oro-hondo">{items}</ol>;
        const lineas = b.lineas.flatMap((l, j) => [j > 0 && <br key={j} />, <span key={`s${j}`}>{enLinea(l)}</span>]);
        return b.tipo === "cita" ? <blockquote key={i} className="border-l-2 border-oro pl-5 font-titulo text-lg text-marino">{lineas}</blockquote> : <p key={i}>{lineas}</p>;
      })}
    </div>
  );
}
