import type { Metadata } from "next";
import { Clock } from "lucide-react";
import Image from "next/image";
import { Cabecera } from "@/components/sitio/cabecera";
import { Pastor } from "@/components/sitio/pastor";
import { Contacto, redesDe } from "@/components/sitio/pie";
import { IconoRed } from "@/components/marca/redes";
import { claseBoton, EnlaceBoton } from "@/components/ui/boton";
import { Revelar } from "@/components/ui/movimiento";
import { Ejemplo } from "@/components/ui/piezas";
import { obtenerConfiguracion } from "@/lib/datos/publico";
import { FOTOS } from "@/lib/fotos";

export const metadata: Metadata = { title: "La iglesia", description: "Conoce a la congregación, cómo visitarnos y las palabras de bienvenida del pastor." };

const VIDA = [
  { titulo: "Adoramos", texto: "Nos reunimos para cantar, orar y escuchar la Palabra como un solo cuerpo.", href: "/eventos", enlace: "Ver los cultos" },
  { titulo: "Aprendemos", texto: "Estudiamos la Biblia en grupo y en casa, con material para cada etapa.", href: "/biblioteca", enlace: "Abrir la biblioteca" },
  { titulo: "Nos sostenemos", texto: "Llevamos las cargas los unos de los otros en oración, con respeto y discreción.", href: "/mi-iglesia/oracion", enlace: "Pedir oración" },
];

export default async function Nosotros() {
  const c = await obtenerConfiguracion();
  const redes = redesDe(c);
  return (
    <>
      <Cabecera titulo={c.nombre_congregacion ?? "Conoce la iglesia"} foto={FOTOS.hermanos}>Quiénes somos, cómo vivimos la fe en comunidad y cómo puedes visitarnos.</Cabecera>
      <section className="contenedor grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <Revelar>
          <h2 className="titulo-l text-marino">Quiénes somos</h2>
          {!c.presentacion && <Ejemplo className="mt-5 text-tenue" />}
          <p className="mt-5 whitespace-pre-line text-lg">
            {c.presentacion ?? "Somos una congregación que se reúne para adorar a Dios, estudiar su Palabra y cuidarse unos a otros. Aquí hay lugar para niños, jóvenes, adultos y familias completas.\n\nEste texto es un ejemplo. Un administrador puede escribir aquí la historia y la presentación reales de la congregación."}
          </p>
        </Revelar>
        <Revelar retraso={0.1} className="relative aspect-[4/3] overflow-hidden rounded-panel"><Image src={FOTOS.congregacion.src} alt={FOTOS.congregacion.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /></Revelar>
      </section>
      <section className="bg-niebla py-20 sm:py-28">
        <div className="contenedor grid gap-12 md:grid-cols-3 md:gap-10">
          {VIDA.map((v) => (
            <Revelar key={v.titulo} className="flex flex-col border-t-2 border-oro pt-6">
              <h2 className="titulo-m text-marino">{v.titulo}</h2>
              <p className="mb-6 mt-3 text-lg">{v.texto}</p>
              <div className="mt-auto"><EnlaceBoton href={v.href} variante="linea" tamano="s">{v.enlace}</EnlaceBoton></div>
            </Revelar>
          ))}
        </div>
      </section>
      <section className="contenedor py-20 sm:py-28"><Revelar><Pastor c={c} /></Revelar></section>
      <section id="visitanos" className="fondo-noche py-20 text-white sm:py-28">
        <div className="contenedor grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <h2 className="titulo-l">Visítanos</h2>
            <p className="mt-4 max-w-md text-lg text-white/85">No necesitas invitación. Ven como estás y pregunta por quien reciba a las visitas.</p>
            {c.mapa_url && <a href={c.mapa_url} target="_blank" rel="noopener noreferrer" className={claseBoton({ variante: "oro" }) + " mt-7"}>Cómo llegar</a>}
          </div>
          <div>
            <h3 className="flex items-center gap-2 text-xl"><Clock className="size-5 text-oro" aria-hidden /> Horarios</h3>
            <p className="mt-4 whitespace-pre-line">{c.horarios ?? <span className="opacity-70">Horarios por confirmar. Mientras tanto, consulta el calendario.</span>}</p>
          </div>
          <div>
            <h3 className="mb-4 text-xl">Contacto</h3>
            <Contacto c={c} />
            {redes.length > 0 && <ul className="mt-5 flex flex-wrap gap-4">{redes.map(({ red, url }) => <li key={red}><a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-oro"><IconoRed red={red} /> {red}</a></li>)}</ul>}
          </div>
        </div>
      </section>
    </>
  );
}
