import type { Metadata, Viewport } from "next";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow/700.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/800.css";
import "./globals.css";
import { faqs, services, site, towns } from "@/lib/site";
import { Footer, Header, MobileCallBar } from "@/components/Chrome";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Retaining Walls Pittsburgh & South Hills | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Retaining wall installation and replacement, patios, walkways and outdoor fireplaces in Pittsburgh's South Hills. Engineered walls, permits handled, free estimates. Licensed & insured.",
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
  },
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#17191c" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": `${site.url}/#business`,
      name: site.legalName,
      url: site.url,
      telephone: site.phone,
      email: site.email,
      address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.state, addressCountry: "US" },
      areaServed: towns.map((t) => ({ "@type": "City", name: `${t.name}, PA` })),
      makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-gold focus:p-3 focus:text-ink">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCallBar />
        <Reveal />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
