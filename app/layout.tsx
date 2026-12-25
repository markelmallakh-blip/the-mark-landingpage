import type { Metadata, Viewport } from "next";
import {
  Archivo,
  Inter_Tight,
  JetBrains_Mono,
  Mrs_Saint_Delafield,
} from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

/** Display face. The width axis gives the condensed, bold uppercase headlines. */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
  preload: true,
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter-tight",
  display: "swap",
  preload: true,
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});

/** Handwritten signature on the hero bio card. */
const signature = Mrs_Saint_Delafield({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-mrs-saint",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — UX & Product Design Studio`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "UX design studio",
    "product design",
    "UI design",
    "startup design partner",
    "web app design",
    "mobile app design",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — UX & Product Design Studio`,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — UX & Product Design Studio`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: site.url,
  areaServed: "Worldwide",
  knowsAbout: [
    "UX Strategy",
    "Product Design",
    "UI Design",
    "Design Systems",
    "Web and Mobile Applications",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${interTight.variable} ${jetbrains.variable} ${signature.variable}`}
    >
      <body>
        {/* Without JavaScript nothing waits for an entrance animation. */}
        <noscript>
          <style>{`[data-reveal],[data-reveal] .hl-word>span,[data-reveal] .eyebrow-dot{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
