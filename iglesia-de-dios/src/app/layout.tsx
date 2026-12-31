import type { Metadata, Viewport } from "next";
import { Alegreya, Alegreya_Sans } from "next/font/google";
import { Avisos } from "@/components/ui/avisos";
import { Movimiento } from "@/components/ui/movimiento";
import { NOMBRE_SITIO, SITIO_URL } from "@/lib/entorno";
import "./globals.css";

// Alegreya nace de la caligrafía, igual que el logotipo; su versión Sans acompaña la interfaz.
const titulo = Alegreya({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--fuente-titulo", display: "swap" });
const cuerpo = Alegreya_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--fuente-texto", display: "swap" });

const descripcion = "Unidos en fe, creciendo en Cristo. Actividades, predicaciones, estudios bíblicos y oración de la congregación.";

export const metadata: Metadata = {
  metadataBase: new URL(SITIO_URL),
  title: { default: NOMBRE_SITIO, template: `%s · ${NOMBRE_SITIO}` },
  description: descripcion,
  openGraph: { type: "website", locale: "es_MX", siteName: NOMBRE_SITIO, title: NOMBRE_SITIO, description: descripcion },
};

export const viewport: Viewport = { themeColor: "#071728", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${titulo.variable} ${cuerpo.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <noscript>
          <style>{`[data-revela]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a href="#contenido" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-campo bg-oro px-5 py-3 font-bold text-noche transition-transform focus:translate-y-0">
          Saltar al contenido
        </a>
        <Movimiento>
          <Avisos>{children}</Avisos>
        </Movimiento>
      </body>
    </html>
  );
}
