"use client";

import { FileUp, X } from "lucide-react";
import { useId, useState } from "react";
import { useFormulario } from "@/components/ui/formulario";
import { crearClienteNavegador } from "@/lib/supabase/navegador";
import { tamanoArchivo } from "@/lib/texto";

/**
 * Sube el archivo directo del navegador al almacenamiento privado y deja su
 * ruta en campos ocultos del formulario. La RLS exige rol de editor.
 */
export function CampoArchivo({ etiqueta, bucket, acepta, ayuda, inicial, campo = "archivo_ruta", alCambiar }: {
  etiqueta: string; bucket: string; acepta?: string; ayuda?: string; campo?: string;
  inicial?: { ruta: string | null; nombre?: string | null; tamano?: number | null };
  /** Avisa cuando hay una subida en curso para bloquear el guardado. */
  alCambiar?: (subiendo: boolean) => void;
}) {
  const id = useId();
  const error = useFormulario().estado?.errores?.archivo;
  const [archivo, setArchivo] = useState(inicial?.ruta ? { ruta: inicial.ruta, nombre: inicial.nombre ?? "Archivo actual", tamano: inicial.tamano ?? null } : null);
  const [subiendo, setSubiendo] = useState(false);
  const [fallo, setFallo] = useState<string>();
  const maximo = bucket === "imagenes" ? 5 : 50;

  async function subir(f: File) {
    setFallo(undefined);
    if (f.size > maximo * 1_048_576) { setFallo(`El archivo pesa ${tamanoArchivo(f.size)}. El máximo es ${maximo} MB.`); return; }
    setSubiendo(true); alCambiar?.(true);
    const ext = f.name.match(/\.[a-z0-9]{2,5}$/i)?.[0].toLowerCase() ?? "";
    const ruta = `${crypto.randomUUID()}${ext}`;
    const { error: e } = await crearClienteNavegador().storage.from(bucket).upload(ruta, f, { contentType: f.type || undefined });
    if (e) setFallo(/mime/i.test(e.message) ? "Ese tipo de archivo no está permitido." : "No se pudo subir. Revisa tu conexión y vuelve a intentarlo.");
    else setArchivo({ ruta, nombre: f.name, tamano: f.size });
    setSubiendo(false); alCambiar?.(false);
  }

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-marino">{etiqueta}</label>
      <input type="hidden" name={campo} value={archivo?.ruta ?? ""} />
      {campo === "archivo_ruta" && <><input type="hidden" name="archivo_nombre" value={archivo?.nombre ?? ""} /><input type="hidden" name="archivo_tamano" value={archivo?.tamano ?? ""} /></>}
      {archivo ? (
        <div className="flex items-center gap-3 rounded-campo bg-cielo px-4 py-2.5">
          <span className="min-w-0 flex-1 truncate">{archivo.nombre} <span className="text-sm text-tenue">{tamanoArchivo(archivo.tamano)}</span></span>
          <button type="button" onClick={() => setArchivo(null)} aria-label={`Quitar ${archivo.nombre}`} className="grid size-10 place-items-center rounded-full hover:bg-white"><X className="size-5" aria-hidden /></button>
        </div>
      ) : (
        <div className="relative flex items-center gap-3 rounded-campo border border-dashed border-acero/60 px-4 py-4 text-acero transition-colors hover:bg-niebla has-focus-visible:outline-3 has-focus-visible:outline-oro">
          <FileUp className="size-5" aria-hidden /> {subiendo ? "Subiendo…" : "Elige un archivo o arrástralo aquí"}
          <input id={id} type="file" accept={acepta} disabled={subiendo} aria-invalid={error ? true : undefined} onChange={(e) => { const f = e.target.files?.[0]; if (f) void subir(f); }} className="absolute inset-0 cursor-pointer opacity-0" />
        </div>
      )}
      {(fallo ?? error) && <p role="alert" className="mt-1.5 text-sm text-alerta">{fallo ?? error}</p>}
      {ayuda && <p className="mt-1.5 text-sm text-tenue">{ayuda}</p>}
    </div>
  );
}
