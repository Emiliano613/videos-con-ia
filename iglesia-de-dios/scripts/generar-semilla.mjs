// Convierte src/lib/contenido-ejemplo.ts en supabase/seed.sql.
// Uso: npm run db:semilla
import { writeFileSync } from "node:fs";
import * as c from "../src/lib/contenido-ejemplo.ts";

const ZONA = "America/Mexico_City";
const q = (v) => (v === null || v === undefined ? "null" : typeof v === "boolean" ? String(v) : `'${String(v).replaceAll("'", "''")}'`);
const hoy = `(now() at time zone '${ZONA}')::date`;
const momento = ({ dia, sabado }, hora) => `((${hoy}${sabado ? ` + (6 - extract(dow from ${hoy})::int)` : ""} + ${dia}) + time '${hora}') at time zone '${ZONA}'`;
const filas = (lista, f) => lista.map((x) => `  (${f(x).join(", ")})`).join(",\n");

const sql = `-- Generado por scripts/generar-semilla.mjs. No lo edites a mano.
-- Contenido de EJEMPLO: se puede borrar desde Administración → Ajustes.

insert into public.eventos (titulo, tipo, inicio, fin, todo_el_dia, descripcion, lugar, autor_id, es_ejemplo) values
${filas(c.EVENTOS_EJEMPLO, (e) => [q(e.titulo), q(e.tipo), momento(e, e.desde), e.hasta ? momento(e, e.hasta) : "null", q(Boolean(e.todo_el_dia)), q(e.descripcion), "null", "null", "true"])};

insert into public.predicaciones (titulo, pasaje, serie, fecha, descripcion, autor_id, es_ejemplo) values
${filas(c.PREDICACIONES_EJEMPLO, (p) => [q(p.titulo), q(p.pasaje), q(p.serie), `${hoy} - ${p.diasAtras}`, q(p.descripcion), "null", "true"])};

insert into public.anuncios (titulo, importante, contenido, autor_id, es_ejemplo) values
${filas(c.ANUNCIOS_EJEMPLO, (a) => [q(a.titulo), q(a.importante), q(a.contenido), "null", "true"])};

insert into public.documentos (titulo, categoria, grupo, publico, descripcion, contenido, enlace, autor_id, es_ejemplo) values
${filas(c.DOCUMENTOS_EJEMPLO, (d) => [q(d.titulo), q(d.categoria), q(d.grupo ?? "general"), q(d.publico), q(d.descripcion), q(d.contenido), q(d.enlace), "null", "true"])};

insert into public.testimonios (titulo, autor_nombre, contenido, estado, usuario_id, es_ejemplo) values
${filas(c.TESTIMONIOS_EJEMPLO, (t) => [q(t.titulo), q(t.autor_nombre), q(t.contenido), "'aprobado'", "null", "true"])};
`;
writeFileSync(new URL("../supabase/seed.sql", import.meta.url), sql);
console.log("supabase/seed.sql actualizado");
