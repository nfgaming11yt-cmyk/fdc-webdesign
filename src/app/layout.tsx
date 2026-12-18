import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { site } from "@/content/site";
import "./globals.css";

// One family, two widths: expanded for display, normal for reading.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "FDC — Studio web à Wavre, sites sur abonnement",
    template: "%s · FDC",
  },
  description:
    "Studio web à Wavre : des sites rapides et entretenus pour les indépendants et PME du Brabant wallon et de Bruxelles. Maquette gratuite en 72 h.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "fr_BE",
    siteName: "FDC",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "FDC, studio web à Wavre" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#F4F4F2",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-BE" className={archivo.variable}>
      <body className="min-h-screen overflow-x-hidden">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-white"
        >
          Aller au contenu
        </a>
        <Nav />
        <main id="contenu">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
