import type { MetadataRoute } from "next";
import { NOMBRE_SITIO } from "@/lib/entorno";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: NOMBRE_SITIO,
    short_name: "Mi Iglesia",
    description: "Tu congregación al alcance de la mano.",
    start_url: "/mi-iglesia",
    display: "standalone",
    background_color: "#071728",
    theme_color: "#071728",
    lang: "es-MX",
    icons: [
      { src: "/marca/icono-192.png", sizes: "192x192", type: "image/png" },
      { src: "/marca/icono-512.png", sizes: "512x512", type: "image/png" },
      { src: "/marca/icono-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
