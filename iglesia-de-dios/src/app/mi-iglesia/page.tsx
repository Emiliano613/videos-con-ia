import { ArrowRight, BookOpenText, HandHeart, MessageSquareQuote, UserRound } from "lucide-react";
import Link from "next/link";
import { after } from "next/server";
import { TarjetaPredicacion } from "@/components/contenido/predicaciones";
import { EnlaceAsistente } from "@/components/portal/asistente";
import { Aviso } from "@/components/portal/aviso";
import { EstadoDePeticion } from "@/components/portal/estado-peticion";
import { Ejemplo, Septimo } from "@/components/ui/piezas";
import { ASISTENTE_LISTO } from "@/lib/asistente/servicio";
import { anunciosVigentes, eventosMiembro, misPeticiones, predicacionesMiembro } from "@/lib/datos/miembro";
import { fechaDia, fechaLarga, fechaMesCorto, horario } from "@/lib/fechas";
import { exigirMiembro } from "@/lib/sesion";
import { crearCliente } from "@/lib/supabase/servidor";

const ACCESOS = [
  { href: "/mi-iglesia/oracion", texto: "Pedir oración", icono: HandHeart },
  { href: "/mi-iglesia/biblioteca", texto: "Estudiar", icono: BookOpenText },
  { href: "/mi-iglesia/testimonios", texto: "Dar testimonio", icono: MessageSquareQuote },
  { href: "/mi-iglesia/perfil", texto: "Mi perfil", icono: UserRound },
];

function saludo() {
  const h = Number(new Intl.DateTimeFormat("es-MX", { hour: "numeric", hourCycle: "h23", timeZone: process.env.NEXT_PUBLIC_ZONA_HORARIA || "America/Mexico_City" }).format(new Date()));
  return h < 12 ? "Buenos días" : h < 19 ? "Buenas tardes" : "Buenas noches";
}

function Titulo({ children, href, enlace }: { children: string; href: string; enlace: string }) {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-4">
      <h2 className="text-2xl text-marino">{children}</h2>
      <Link href={href} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-acero underline-offset-4 hover:underline">{enlace} <ArrowRight className="size-4" aria-hidden /></Link>
    </div>
  );
}

export default async function PanelPersonal() {
  const perfil = await exigirMiembro();
  const [avisos, eventos, predicaciones, peticiones] = await Promise.all([anunciosVigentes(3), eventosMiembro(), predicacionesMiembro(), misPeticiones(perfil.id)]);
  const cliente = await crearCliente();
  after(async () => { await cliente.rpc("registrar_actividad", { p_tipo: "visita_portal" }); });

  const ahora = new Date().toISOString();
  const proximos = eventos.filter((e) => (e.fin ?? e.inicio) >= ahora).slice(0, 4);
  const [siguiente, ...resto] = proximos;
  const abiertas = peticiones.filter((p) => p.estado === "recibida" || p.estado === "en_oracion").slice(0, 3);

  return (
    <div className="space-y-12">
      <section className="fondo-noche relative overflow-hidden rounded-panel px-6 py-8 text-white sm:px-10 sm:py-10">
        <Septimo className="absolute right-6 top-8 sm:right-10" />
        <p className="text-white/80">{saludo()}</p>
        <h1 className="titulo-l mt-1">{perfil.nombre.split(" ")[0]}</h1>
        {siguiente ? (
          <Link href={`/mi-iglesia/calendario?evento=${siguiente.id}`} className="cristal group mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-campo xl:gap-x-6 px-5 py-4">
            <span className="text-oro-claro">Próxima actividad</span>
            <Ejemplo si={siguiente.es_ejemplo} className="xl:order-last" />
            <span className="w-full text-lg font-bold xl:w-auto">{siguiente.titulo}</span>
            <span className="text-white/85 first-letter:uppercase">{fechaLarga(siguiente.inicio)}, {horario(siguiente)}</span>
          </Link>
        ) : <p className="mt-6 text-white/80">No hay actividades programadas por ahora.</p>}
      </section>

      <nav aria-label="Accesos directos">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {ACCESOS.map(({ href, texto, icono: Icono }) => (
            <li key={href}>
              <Link href={href} className="group flex h-full flex-col gap-6 rounded-panel bg-white p-5 shadow-panel transition-transform duration-500 ease-sereno hover:-translate-y-1">
                <Icono className="size-7 text-oro-hondo" strokeWidth={1.6} aria-hidden /><span className="font-bold text-marino">{texto}</span>
              </Link>
            </li>
          ))}
        </ul>
        {ASISTENTE_LISTO && <div className="mt-3 sm:mt-4"><EnlaceAsistente /></div>}
      </nav>

      <div className="grid gap-12 xl:grid-cols-[1.35fr_1fr]">
        <section>
          <Titulo href="/mi-iglesia/avisos" enlace="Todos">Avisos</Titulo>
          {avisos.length ? <ul className="space-y-3">{avisos.map((a) => <Aviso key={a.id} a={a} resumen />)}</ul> : <p className="text-tenue">No hay avisos nuevos.</p>}
        </section>
        <section>
          <Titulo href="/mi-iglesia/calendario" enlace="Calendario">Después de eso</Titulo>
          {resto.length ? (
            <ul className="divide-y divide-linea">
              {resto.map((e) => (
                <li key={e.id}><Link href={`/mi-iglesia/calendario?evento=${e.id}`} className="group flex items-center gap-4 py-3.5">
                  <span className="w-12 text-center leading-none text-marino"><span className="block font-titulo text-3xl">{fechaDia(e.inicio)}</span><span className="text-xs text-tenue">{fechaMesCorto(e.inicio)}</span></span>
                  <span><span className="block font-bold text-marino underline-offset-4 group-hover:underline">{e.titulo}</span><span className="text-sm text-tenue">{horario(e)}</span></span>
                </Link></li>
              ))}
            </ul>
          ) : <p className="text-tenue">Nada más por ahora.</p>}
        </section>
      </div>

      <div className="grid gap-12 xl:grid-cols-[1.35fr_1fr]">
        <section>
          <Titulo href="/mi-iglesia/predicaciones" enlace="Archivo">Mensajes recientes</Titulo>
          {predicaciones.length ? <ul className="grid gap-6 text-marino sm:grid-cols-2">{predicaciones.slice(0, 2).map((p) => <li key={p.id}><TarjetaPredicacion p={p} base="/mi-iglesia/predicaciones" /></li>)}</ul> : <p className="text-tenue">Todavía no hay predicaciones.</p>}
        </section>
        <section>
          <Titulo href="/mi-iglesia/oracion" enlace="Ver todas">Mis peticiones</Titulo>
          {abiertas.length ? (
            <ul className="space-y-3">{abiertas.map((p) => <li key={p.id} className="rounded-campo bg-white p-4 shadow-panel"><p className="font-bold text-marino">{p.asunto}</p><EstadoDePeticion estado={p.estado} /></li>)}</ul>
          ) : <p className="text-tenue">No tienes peticiones abiertas. Cuando envíes una, aquí verás su avance.</p>}
        </section>
      </div>
    </div>
  );
}
