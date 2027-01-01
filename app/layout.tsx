import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { chargerSite, chargerThemeAnnee } from "@/lib/contenu";
import { estIndexable, urlDuSite } from "@/lib/site";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#07080C" };

export async function generateMetadata(): Promise<Metadata> {
  const [site, theme] = await Promise.all([chargerSite(), chargerThemeAnnee()]);
  return {
    metadataBase: new URL(urlDuSite()),
    title: site.seo.titre,
    description: site.seo.description,
    alternates: { canonical: "/" },
    // La préproduction reste hors des moteurs de recherche.
    robots: estIndexable() ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: site.nom,
      title: site.seo.titre,
      description: site.seo.description,
      url: "/",
      images: [{ url: theme.visuel, width: 2560, height: 1440, alt: `${theme.annee}, l’année de la ${theme.titre}` }],
    },
    twitter: { card: "summary_large_image", title: site.seo.titre, description: site.seo.description, images: [theme.visuel] },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${instrumentSerif.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
