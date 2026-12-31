import { ESTADOS_PETICION, type EstadoPeticion } from "@/lib/tipos";

const PASOS: EstadoPeticion[] = ["recibida", "en_oracion", "respondida"];

/** Avance de una petición en tres pasos. */
export function EstadoDePeticion({ estado }: { estado: EstadoPeticion }) {
  if (estado === "cerrada") return <p className="mt-2 text-sm text-tenue">Cerrada</p>;
  const n = PASOS.indexOf(estado);
  return (
    <div className="mt-3">
      <div aria-hidden className="flex gap-1.5">{PASOS.map((p, i) => <span key={p} className={`h-1.5 flex-1 rounded-full ${i <= n ? (n === 2 ? "bg-bien" : "bg-oro") : "bg-linea"}`} />)}</div>
      <p className="mt-1.5 text-sm font-medium text-tinta"><span className="sr-only">Estado: </span>{ESTADOS_PETICION[estado]}</p>
    </div>
  );
}
