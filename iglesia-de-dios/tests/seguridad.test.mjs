/**
 * Pruebas de permisos contra una base de datos Supabase LOCAL (npx supabase start).
 * Cada prueba usa la API igual que lo haría un atacante con la clave pública.
 *   npm run test:seguridad
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { after, before, test } from "node:test";
import { createClient } from "@supabase/supabase-js";

const salida = execFileSync("npx", ["supabase", "status", "-o", "json"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
const E = JSON.parse(salida.slice(salida.indexOf("{"), salida.lastIndexOf("}") + 1));
assert.match(E.API_URL, /127\.0\.0\.1|localhost/, "Estas pruebas crean y borran cuentas: solo se ejecutan en local.");

const opciones = { auth: { persistSession: false, autoRefreshToken: false } };
const servicio = createClient(E.API_URL, E.SECRET_KEY, opciones);
const anonimo = createClient(E.API_URL, E.PUBLISHABLE_KEY, opciones);
const marca = Date.now();
const u = {};

async function crear(nombre, rol, estado) {
  const email = `${nombre}-${marca}@prueba.test`, password = `clave-${marca}-${nombre}`;
  const { data, error } = await servicio.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { nombre: `Prueba ${nombre}`, rol: "admin" } });
  assert.ifError(error);
  const inicial = await servicio.from("perfiles").select("rol, estado").eq("id", data.user.id).single();
  if (rol) assert.ifError((await servicio.from("perfiles").update({ rol, estado }).eq("id", data.user.id)).error);
  const c = createClient(E.API_URL, E.PUBLISHABLE_KEY, opciones);
  assert.ifError((await c.auth.signInWithPassword({ email, password })).error);
  u[nombre] = { c, id: data.user.id, inicial: inicial.data };
}

before(async () => {
  await Promise.all([crear("nuevo"), crear("ana", "miembro", "activo"), crear("beto", "miembro", "activo"), crear("lider", "lider", "activo"), crear("editor", "editor", "activo"), crear("admin", "admin", "activo"), crear("suspendida", "editor", "suspendido")]);
});
after(async () => { for (const { id } of Object.values(u)) await servicio.auth.admin.deleteUser(id); });

const vacio = (r, m) => assert.ok(r.error || (r.data ?? []).length === 0, m ?? "no debía devolver filas");
const rechazado = (r, m) => assert.ok(r.error, m ?? "la operación debía rechazarse");

test("el registro no permite elegir rol y deja la cuenta pendiente", () => {
  assert.deepEqual(u.nuevo.inicial, { rol: "miembro", estado: "pendiente" });
});

test("sin sesión no se lee nada privado", async () => {
  for (const t of ["perfiles", "peticiones", "respuestas_peticion", "testimonios", "anuncios", "actividad"]) vacio(await anonimo.from(t).select("*"), t);
  rechazado(await anonimo.rpc("estadisticas"));
  rechazado(await anonimo.rpc("testimonios_publicados"));
  rechazado(await anonimo.rpc("eliminar_mi_cuenta"));
});

test("nadie puede subirse de rol ni activarse", async () => {
  for (const k of ["nuevo", "ana", "editor"]) {
    rechazado(await u[k].c.from("perfiles").update({ rol: "admin" }).eq("id", u[k].id));
    rechazado(await u[k].c.from("perfiles").update({ estado: "activo" }).eq("id", u[k].id));
    rechazado(await u[k].c.rpc("admin_actualizar_usuario", { p_id: u[k].id, p_rol: "admin", p_estado: "activo" }));
    rechazado(await u[k].c.rpc("admin_eliminar_usuario", { p_id: u.beto.id }));
  }
});

test("cada quien ve solo su perfil; el administrador ve todos", async () => {
  assert.equal((await u.ana.c.from("perfiles").select("id")).data.length, 1);
  assert.equal((await u.lider.c.from("perfiles").select("id")).data.length, 1);
  assert.equal((await u.editor.c.from("perfiles").select("id")).data.length, 1);
  assert.ok((await u.admin.c.from("perfiles").select("id")).data.length >= 7);
  vacio(await u.ana.c.from("perfiles").update({ nombre: "Intruso" }).eq("id", u.beto.id).select());
});

test("cuentas pendientes o suspendidas no usan el portal", async () => {
  vacio(await u.nuevo.c.from("anuncios").select("id"));
  vacio(await u.suspendida.c.from("anuncios").select("id"));
  vacio(await u.nuevo.c.rpc("testimonios_publicados"));
  rechazado(await u.nuevo.c.from("peticiones").insert({ asunto: "Hola", contenido: "No debería entrar", visibilidad: "privada" }));
  rechazado(await u.suspendida.c.from("anuncios").insert({ titulo: "Intruso", contenido: "No debería entrar" }));
});

test("petición privada: solo la lee su autor", async () => {
  const { data: p, error } = await u.ana.c.from("peticiones").insert({ asunto: "Privada", contenido: "Solo entre Dios y yo", visibilidad: "privada" }).select("id, autor_nombre").single();
  assert.ifError(error);
  assert.equal(p.autor_nombre, "Prueba ana");
  for (const k of ["beto", "lider", "editor", "admin", "nuevo"]) vacio(await u[k].c.from("peticiones").select("*").eq("id", p.id), k);
  rechazado(await u.lider.c.from("respuestas_peticion").insert({ peticion_id: p.id, mensaje: "Te leo" }));
  rechazado(await u.admin.c.rpc("cambiar_estado_peticion", { p_id: p.id, p_estado: "cerrada" }));
  rechazado(await u.admin.c.rpc("cambiar_visibilidad_peticion", { p_id: p.id, p_visibilidad: "lideres" }));
});

test("petición compartida: líderes y admin sí; miembros y editores no; se puede volver privada", async () => {
  const { data: p } = await u.ana.c.from("peticiones").insert({ asunto: "Compartida", contenido: "Oren conmigo", visibilidad: "lideres" }).select("id").single();
  for (const k of ["lider", "admin"]) assert.equal((await u[k].c.from("peticiones").select("id").eq("id", p.id)).data.length, 1, k);
  for (const k of ["beto", "editor"]) vacio(await u[k].c.from("peticiones").select("id").eq("id", p.id), k);
  assert.ifError((await u.lider.c.rpc("cambiar_estado_peticion", { p_id: p.id, p_estado: "en_oracion" })).error);
  assert.ifError((await u.lider.c.from("respuestas_peticion").insert({ peticion_id: p.id, mensaje: "Estamos orando" })).error);
  rechazado(await u.beto.c.from("respuestas_peticion").insert({ peticion_id: p.id, mensaje: "Curioso" }));
  const { data: r } = await u.ana.c.from("respuestas_peticion").select("mensaje, autor_nombre").eq("peticion_id", p.id);
  assert.deepEqual(r, [{ mensaje: "Estamos orando", autor_nombre: "Prueba lider" }]);
  vacio(await u.beto.c.from("respuestas_peticion").select("*").eq("peticion_id", p.id));
  assert.ifError((await u.ana.c.rpc("cambiar_visibilidad_peticion", { p_id: p.id, p_visibilidad: "privada" })).error);
  vacio(await u.lider.c.from("peticiones").select("id").eq("id", p.id));
  vacio(await u.lider.c.from("respuestas_peticion").select("id").eq("peticion_id", p.id));
});

test("no se puede suplantar al autor de una petición ni editarla directamente", async () => {
  rechazado(await u.ana.c.from("peticiones").insert({ asunto: "Falsa", contenido: "A nombre de otro", visibilidad: "lideres", usuario_id: u.beto.id }));
  rechazado(await u.ana.c.from("peticiones").insert({ asunto: "Falsa", contenido: "Con otro nombre", visibilidad: "lideres", autor_nombre: "Pastor" }));
  rechazado(await u.lider.c.from("peticiones").update({ contenido: "alterada" }).neq("folio", 0));
});

test("contenido: solo editores y administradores escriben", async () => {
  const filas = { anuncios: { titulo: "Prueba", contenido: "Texto" }, eventos: { titulo: "Prueba", tipo: "culto", inicio: new Date().toISOString() }, predicaciones: { titulo: "Prueba" }, documentos: { titulo: "Prueba", categoria: "estudio", contenido: "Texto" } };
  for (const [t, f] of Object.entries(filas)) {
    for (const k of ["ana", "lider", "suspendida"]) rechazado(await u[k].c.from(t).insert(f), `${k} en ${t}`);
    rechazado(await anonimo.from(t).insert(f), t);
    const { data, error } = await u.editor.c.from(t).insert(f).select("id").single();
    assert.ifError(error);
    vacio(await u.ana.c.from(t).update({ titulo: "Hackeado" }).eq("id", data.id).select(), t);
    vacio(await u.ana.c.from(t).delete().eq("id", data.id).select(), t);
    assert.equal((await u.admin.c.from(t).delete().eq("id", data.id).select()).data.length, 1);
  }
  vacio(await u.editor.c.from("configuracion").update({ direccion: "X" }).eq("id", true).select());
});

test("borradores y contenido de miembros no se filtran", async () => {
  const { data } = await u.editor.c.from("eventos").insert([
    { titulo: "Interno", tipo: "reunion", inicio: new Date().toISOString(), publico: false, publicado: true },
    { titulo: "Borrador", tipo: "reunion", inicio: new Date().toISOString(), publico: true, publicado: false },
  ]).select("id");
  const ids = data.map((x) => x.id);
  vacio(await anonimo.from("eventos").select("id").in("id", ids));
  vacio(await u.nuevo.c.from("eventos").select("id").in("id", ids));
  assert.equal((await u.ana.c.from("eventos").select("id").in("id", ids)).data.length, 1);
  await servicio.from("eventos").delete().in("id", ids);
});

test("testimonios: moderación obligatoria y anonimato real", async () => {
  rechazado(await u.ana.c.from("testimonios").insert({ titulo: "Directo", contenido: "Intento publicarme sin revisión", estado: "aprobado" }));
  const { data: t, error } = await u.ana.c.from("testimonios").insert({ titulo: "Anónimo", contenido: "Dios ha sido bueno conmigo siempre", mostrar_nombre: false }).select("id, autor_nombre").single();
  assert.ifError(error);
  assert.equal(t.autor_nombre, "Anónimo");
  vacio(await u.ana.c.from("testimonios").update({ estado: "aprobado" }).eq("id", t.id).select());
  assert.ok(!(await u.beto.c.rpc("testimonios_publicados")).data.some((x) => x.id === t.id));
  assert.equal((await u.editor.c.from("testimonios").update({ estado: "aprobado" }).eq("id", t.id).select("id")).data.length, 1);
  const visto = (await u.beto.c.rpc("testimonios_publicados")).data.find((x) => x.id === t.id);
  assert.ok(visto && !("usuario_id" in visto), "no debe revelar el id del autor");
  vacio(await u.beto.c.from("testimonios").select("usuario_id").eq("id", t.id));
});

test("archivos: subir exige rol y leer exige poder ver la ficha", async () => {
  const ruta = `prueba-${marca}.pdf`, pdf = new Blob(["%PDF-1.4 prueba"], { type: "application/pdf" });
  rechazado(await u.ana.c.storage.from("documentos").upload(ruta, pdf));
  rechazado(await anonimo.storage.from("imagenes").upload("x.png", new Blob(["x"], { type: "image/png" })));
  assert.ifError((await u.editor.c.storage.from("documentos").upload(ruta, pdf)).error);
  rechazado(await u.editor.c.storage.from("documentos").upload(`malo-${marca}.html`, new Blob(["<script>"], { type: "text/html" })));
  rechazado(await u.ana.c.storage.from("documentos").createSignedUrl(ruta, 60), "sin ficha no hay archivo");
  const { data: d } = await u.editor.c.from("documentos").insert({ titulo: "Con archivo", categoria: "documento", archivo_ruta: ruta }).select("id").single();
  assert.ifError((await u.ana.c.storage.from("documentos").createSignedUrl(ruta, 60)).error);
  rechazado(await anonimo.storage.from("documentos").createSignedUrl(ruta, 60));
  rechazado(await u.nuevo.c.storage.from("documentos").createSignedUrl(ruta, 60));
  await servicio.from("documentos").delete().eq("id", d.id);
  await servicio.storage.from("documentos").remove([ruta]);
});

test("asistente: solo cuentas activas, límite diario exacto y ajustes solo del administrador", async () => {
  for (const c of [anonimo, u.nuevo.c, u.suspendida.c]) {
    vacio(await c.from("asistente_ajustes").select("notas"));
    rechazado(await c.rpc("asistente_apartar"));
  }
  for (const k of ["ana", "lider", "editor"]) vacio(await u[k].c.from("asistente_ajustes").update({ limite_diario: 200 }).eq("id", true).select());
  const { data: antes } = await u.admin.c.from("asistente_ajustes").select("activo, limite_diario").single();
  try {
    assert.ifError((await u.admin.c.from("asistente_ajustes").update({ activo: true, limite_diario: 3 }).eq("id", true)).error);
    // Cinco a la vez: solo pasan tres.
    const r = (await Promise.all(Array.from({ length: 5 }, () => u.ana.c.rpc("asistente_apartar")))).map((x) => x.data);
    assert.deepEqual(r.toSorted((a, b) => a - b), [-1, -1, 0, 1, 2]);
    assert.equal((await u.beto.c.rpc("asistente_apartar")).data, 2, "el límite es por persona");
    // Nadie puede leer ni reiniciar su contador.
    rechazado(await u.ana.c.from("asistente_uso").select("*"));
    rechazado(await u.ana.c.from("asistente_uso").delete().eq("usuario_id", u.ana.id));
    // Al día siguiente vuelve a empezar.
    assert.ifError((await servicio.from("asistente_uso").update({ dia: "2020-01-01" }).eq("usuario_id", u.ana.id)).error);
    assert.equal((await u.ana.c.rpc("asistente_apartar")).data, 2);
    await u.admin.c.from("asistente_ajustes").update({ activo: false }).eq("id", true);
    assert.equal((await u.beto.c.rpc("asistente_apartar")).data, null, "en pausa no cuenta ni responde");
  } finally { await servicio.from("asistente_ajustes").update(antes).eq("id", true); }
});

test("un administrador gestiona cuentas y cada persona puede borrar la suya", async () => {
  assert.ifError((await u.admin.c.rpc("admin_actualizar_usuario", { p_id: u.nuevo.id, p_rol: "miembro", p_estado: "activo" })).error);
  assert.ok((await u.nuevo.c.from("anuncios").select("id")).data);
  assert.ifError((await u.ana.c.rpc("eliminar_mi_cuenta")).error);
  assert.equal((await servicio.from("peticiones").select("id").eq("usuario_id", u.ana.id)).data.length, 0);
  assert.equal((await servicio.from("perfiles").select("id").eq("id", u.ana.id)).data.length, 0);
});
