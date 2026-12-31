import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { TarjetaPredicacion } from "@/components/contenido/predicaciones";
import { Pastor } from "@/components/sitio/pastor";
import { PortadaInicio } from "@/components/sitio/portada-inicio";
import { ListaEventos, Semana } from "@/components/sitio/semana";
import { Telefono } from "@/components/sitio/telefono";
import { Versiculo } from "@/components/sitio/versiculo";
import { EnlaceBoton } from "@/components/ui/boton";
import { Revelar } from "@/components/ui/movimiento";
import { Ejemplo } from "@/components/ui/piezas";
import { Paralaje } from "@/components/ui/profundidad";
import { obtenerConfiguracion, obtenerEventos, obtenerHoy, obtenerPredicaciones } from "@/lib/datos/publico";
import { fechaLarga, horario } from "@/lib/fechas";
import { FOTOS } from "@/lib/fotos";

function VerTodo({ href, children }: { href: string; children: string }) {
  return <Link href={href} className="group inline-flex min-h-11 items-center gap-2 font-bold underline-offset-4 hover:underline">{children} <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden /></Link>;
}

export default async function Inicio() {
  const [c, eventos, predicaciones, hoy] = await Promise.all([obtenerConfiguracion(), obtenerEventos(), obtenerPredicaciones(), obtenerHoy()]);
  const proximos = eventos.filter((e) => (e.fin ?? e.inicio) >= hoy.instante);
  const [primero] = proximos;
  const [ultima, ...recientes] = predicaciones;

  return (
    <>
      <PortadaInicio
        enVivo={c.en_vivo}
        proximo={primero ? { id: primero.id, titulo: primero.titulo, cuando: `${fechaLarga(primero.inicio)}, ${horario(primero)}`, ejemplo: primero.es_ejemplo } : null}
      />
      <div id="versiculo" className="scroll-mt-0"><Versiculo texto={c.versiculo_texto} cita={c.versiculo_cita} /></div>

      <section className="contenedor py-24 sm:py-32">
        <Revelar className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="titulo-l max-w-[14ch] text-marino">Nuestra semana juntos</h2>
          <span className="text-marino"><VerTodo href="/eventos">Ver el calendario</VerTodo></span>
        </Revelar>
        <Revelar className="mt-10" retraso={0.1}><Semana eventos={eventos} hoy={hoy.clave} /></Revelar>
        <Revelar className="mt-16">
          <h3 className="mb-6 text-2xl text-marino">Próximos eventos</h3>
          {proximos.length ? <ListaEventos eventos={proximos.slice(0, 4)} /> : <p className="text-lg text-tenue">Muy pronto publicaremos las próximas actividades.</p>}
        </Revelar>
      </section>

      <section className="overflow-hidden bg-niebla py-24 sm:py-32">
        <div className="contenedor grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="relative mb-14 sm:mb-20 lg:col-span-6 lg:mb-0 xl:col-span-7">
            <Paralaje recorrido={24} className="w-[86%]"><div className="relative aspect-[4/3] overflow-hidden rounded-panel"><Image src={FOTOS.adoracion.src} alt={FOTOS.adoracion.alt} fill sizes="(min-width: 1024px) 50vw, 86vw" className="object-cover" /></div></Paralaje>
            <Paralaje recorrido={64} className="absolute -bottom-10 right-0 w-[42%]"><div className="relative aspect-[3/4] overflow-hidden rounded-panel border-8 border-niebla"><Image src={FOTOS.biblia.src} alt={FOTOS.biblia.alt} fill sizes="(min-width: 1024px) 25vw, 42vw" className="object-cover" /></div></Paralaje>
          </div>
          <Revelar className="lg:col-span-6 lg:pl-8 xl:col-span-5">
            <h2 className="titulo-l text-marino">Una familia que camina junta</h2>
            {!c.presentacion && <Ejemplo className="mt-5 text-tenue" />}
            <p className="mt-4 whitespace-pre-line text-lg">
              {c.presentacion ?? "Somos una congregación que se reúne para adorar a Dios, estudiar su Palabra y cuidarse unos a otros. Aquí hay lugar para niños, jóvenes, adultos y familias completas."}
            </p>
            <div className="mt-8"><EnlaceBoton href="/nosotros">Conocer la iglesia</EnlaceBoton></div>
          </Revelar>
        </div>
      </section>

      <section className="fondo-noche py-24 text-white sm:py-32">
        <div className="contenedor">
          <Revelar className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="titulo-l">Últimas predicaciones</h2>
            <VerTodo href="/predicaciones">Ver el archivo</VerTodo>
          </Revelar>
          {ultima ? (
            <div className="mt-12 grid gap-12 lg:grid-cols-[1.75fr_1fr] lg:gap-16">
              <Revelar className="[&_h3]:text-3xl [&_h3]:sm:text-4xl"><TarjetaPredicacion p={ultima} base="/predicaciones" /></Revelar>
              <Revelar retraso={0.12}><ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1">{recientes.slice(0, 2).map((p) => <li key={p.id}><TarjetaPredicacion p={p} base="/predicaciones" /></li>)}</ul></Revelar>
            </div>
          ) : <p className="mt-8 text-lg text-white/75">Muy pronto compartiremos aquí los mensajes de la congregación.</p>}
        </div>
      </section>

      <section className="contenedor py-24 sm:py-32"><Revelar><Pastor c={c} /></Revelar></section>

      <section className="relative isolate overflow-hidden text-white">
        <Paralaje recorrido={50} className="absolute inset-x-0 -inset-y-16 -z-20"><Image src={FOTOS.lago.src} alt="" fill sizes="100vw" className="object-cover" /></Paralaje>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(7_23_40/0.94),rgb(7_23_40/0.6))]" />
        <div className="contenedor grid items-center gap-16 py-24 sm:py-28 lg:grid-cols-[1.2fr_1fr]">
          <Revelar>
            <h2 className="titulo-l max-w-[13ch]">Tu iglesia en la palma de tu mano</h2>
            <p className="mt-6 max-w-xl text-lg text-white/85">Mi Iglesia es el espacio de los hermanos. Con tu cuenta puedes:</p>
            <ul className="mt-6 grid max-w-xl gap-x-8 sm:grid-cols-2">
              {["Leer los avisos de la congregación", "Enviar peticiones de oración", "Consultar el calendario completo", "Estudiar con el material de los miembros", "Escuchar todas las predicaciones", "Compartir tu testimonio"].map((t) => <li key={t} className="border-t border-white/20 py-3.5">{t}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3"><EnlaceBoton href="/registro" variante="oro">Crear mi cuenta</EnlaceBoton><EnlaceBoton href="/acceso" variante="cristal">Ya tengo cuenta</EnlaceBoton></div>
          </Revelar>
          <Telefono />
        </div>
      </section>
    </>
  );
}
