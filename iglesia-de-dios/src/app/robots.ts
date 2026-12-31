import type { MetadataRoute } from "next";
import { SITIO_URL } from "@/lib/entorno";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/mi-iglesia", "/admin", "/api/", "/auth/", "/restablecer", "/cuenta-en-revision"] },
    sitemap: `${SITIO_URL}/sitemap.xml`,
  };
}
