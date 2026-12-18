import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { site } from "@/content/site";
import "./globals.css";

// One family: Figtree, a soft geometric sans (variable weight).
const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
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
  themeColor: "#FAF9F7",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-BE" className={figtree.variable}>
      <body className="min-h-screen overflow-x-hidden">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-3 focus:text-white"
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
