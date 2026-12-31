import type { Metadata } from "next";
import { Aviso } from "@/components/portal/aviso";
import { EncabezadoPagina, Vacio } from "@/components/ui/piezas";
import { anunciosVigentes } from "@/lib/datos/miembro";
import { exigirMiembro } from "@/lib/sesion";

export const metadata: Metadata = { title: "Avisos" };

export default async function Avisos() {
  await exigirMiembro();
  const lista = await anunciosVigentes();
  return (
    <>
      <EncabezadoPagina titulo="Avisos de la congregación">Comunicados vigentes, con los importantes primero.</EncabezadoPagina>
      {lista.length ? <ul className="max-w-3xl space-y-4">{lista.map((a) => <Aviso key={a.id} a={a} />)}</ul> : <Vacio titulo="No hay avisos por ahora"><p>Cuando los líderes publiquen uno, lo verás aquí y en tu inicio.</p></Vacio>}
    </>
  );
}
