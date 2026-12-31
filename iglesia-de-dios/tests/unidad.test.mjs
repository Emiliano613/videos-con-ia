import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test } from "node:test";

// Resuelve el alias "@/..." de TypeScript para poder probar los módulos sin compilar.
registerHooks({ resolve: (s, c, n) => (s.startsWith("@/") ? n(new URL(`../src/${s.slice(2)}.ts`, import.meta.url).href, c) : n(s, c)) });
const f = await import("../src/lib/fechas.ts");
const { leerVideo } = await import("../src/lib/video.ts");
const { crearIcs } = await import("../src/lib/ics.ts");
const { rutaInterna } = await import("../src/lib/formularios.ts");

test("fecha y hora de formulario ida y vuelta en la zona de la iglesia", () => {
  assert.equal(f.desdeCampoLocal("2026-03-07T10:00"), "2026-03-07T16:00:00.000Z");
  for (const l of ["2026-01-01T00:00", "2026-07-15T23:59", "2026-12-31T18:30"]) assert.equal(f.aCampoLocal(f.desdeCampoLocal(l)), l);
});
test("las columnas date no cambian de día", () => {
  assert.equal(f.claveDia("2026-02-01"), "2026-02-01");
  assert.match(f.fechaMedia("2026-02-01"), /^1 de febrero de 2026$/);
});
test("el sábado es la séptima columna y el mes sale completo", () => {
  for (let m = 0; m < 24; m++) {
    const s = f.semanasDelMes(2026 + Math.floor(m / 12), m % 12);
    assert.ok(s.every((x) => x.length === 7 && new Date(`${x[6].clave}T12:00Z`).getUTCDay() === 6));
    assert.equal(s.flat().filter((d) => d.delMes).length, new Date(Date.UTC(2026, m + 1, 0)).getUTCDate());
  }
  assert.equal(f.semanaDe("2026-03-04")[6], "2026-03-07");
});
test("reconoce enlaces de video y rechaza el resto", () => {
  const id = "abcDEF12_-3";
  for (const u of [`https://www.youtube.com/watch?v=${id}&t=3`, `https://youtu.be/${id}?si=x`, `https://m.youtube.com/live/${id}`, `https://www.youtube.com/shorts/${id}`]) assert.match(leerVideo(u).insertar, new RegExp(`embed/${id}`));
  assert.equal(leerVideo("https://www.facebook.com/iglesia/videos/123/").plataforma, "facebook");
  for (const u of [null, "", "nada", "https://youtube.com.malo.com/watch?v=abcDEF12_-3", "https://vimeo.com/1", "https://www.youtube.com/@canal"]) assert.equal(leerVideo(u), null);
});
test("el archivo de calendario escapa texto y respeta días completos", () => {
  const e = { id: "1", titulo: "Cena; amor, paz", descripcion: "Uno\nDos", tipo: "culto", inicio: "2026-03-07T16:00:00Z", fin: null, todo_el_dia: false, lugar: null, enlace: null };
  assert.match(crearIcs(e), /SUMMARY:Cena\\; amor\\, paz\r\n/);
  assert.match(crearIcs(e), /DTEND:20260307T170000Z/);
  assert.match(crearIcs({ ...e, todo_el_dia: true }), /DTSTART;VALUE=DATE:20260307\r\nDTEND;VALUE=DATE:20260308/);
});
test("solo redirige a rutas del propio sitio", () => {
  assert.equal(rutaInterna("/mi-iglesia/oracion"), "/mi-iglesia/oracion");
  for (const r of ["//malo.com", "/\\malo.com", "https://malo.com", "javascript:alert(1)", null]) assert.equal(rutaInterna(r), "/mi-iglesia");
});
