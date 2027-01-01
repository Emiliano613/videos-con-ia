import { MessagesSquare } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Asistente } from "@/components/portal/asistente";
import { EncabezadoPagina, Vacio } from "@/components/ui/piezas";
import { ASISTENTE_LISTO } from "@/lib/asistente/servicio";
import { ajustesAsistente } from "@/lib/datos/miembro";
import { exigirMiembro } from "@/lib/sesion";

export const metadata: Metadata = { title: "Asistente" };

export default async function PaginaAsistente() {
  const perfil = await exigirMiembro();
  const { activo } = await ajustesAsistente();
  return (
    <>
      <EncabezadoPagina titulo="Asistente" />
      {ASISTENTE_LISTO && activo ? <Asistente key={perfil.id} usuario={perfil.id} /> : (
        <Vacio icono={<MessagesSquare className="size-8 text-oro-hondo" strokeWidth={1.5} aria-hidden />} titulo={ASISTENTE_LISTO ? "El asistente está en pausa" : "El asistente todavía no está activado"}>
          <p>{ASISTENTE_LISTO ? "Vuelve más tarde." : "Muy pronto podrás hacerle aquí tus preguntas sobre la Biblia y la congregación."} Mientras tanto, los líderes pueden orientarte y en la <Link href="/mi-iglesia/biblioteca" className="font-bold text-acero underline underline-offset-4">Biblioteca</Link> hay materiales de estudio.</p>
          {perfil.rol === "admin" && <p className="text-sm">{ASISTENTE_LISTO ? "Lo puedes reanudar en Administración, Ajustes." : "Solo para administradores: falta agregar una forma de pago en Vercel (AI Gateway) y elegir el modelo. El resto ya está listo."}</p>}
        </Vacio>
      )}
    </>
  );
}
