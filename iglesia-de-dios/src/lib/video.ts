export interface Video {
  plataforma: "youtube" | "facebook";
  insertar: string;
  miniatura: string | null;
}

/** Reconoce enlaces de YouTube y Facebook y devuelve la dirección para insertarlos. Cualquier otro enlace devuelve null. */
export function leerVideo(url: string | null): Video | null {
  if (!url) return null;
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^(www|m|web)\./, "");

  if (host === "youtube.com" || host === "youtu.be") {
    const partes = u.pathname.split("/").filter(Boolean);
    const canal = partes[0] === "channel" && /^UC[\w-]{22}$/.test(partes[1] ?? "") ? partes[1] : null;
    if (canal) {
      return { plataforma: "youtube", insertar: `https://www.youtube-nocookie.com/embed/live_stream?channel=${canal}`, miniatura: null };
    }
    const id = host === "youtu.be" ? partes[0] : ["live", "embed", "shorts"].includes(partes[0]) ? partes[1] : u.searchParams.get("v");
    if (!id || !/^[\w-]{11}$/.test(id)) return null;
    return {
      plataforma: "youtube",
      insertar: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
      miniatura: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    };
  }
  if (host === "facebook.com" || host === "fb.watch") {
    return {
      plataforma: "facebook",
      insertar: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&lazy=true`,
      miniatura: null,
    };
  }
  return null;
}
