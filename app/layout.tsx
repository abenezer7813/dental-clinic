import type { Metadata } from "next";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/noto-sans-ethiopic/400.css";
import "@fontsource/noto-sans-ethiopic/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/noto-serif-ethiopic/600.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LangSync from "@/components/LangSync";
import T from "@/components/T";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
};

// Tells search engines this is a dental clinic, with its phone, address and hours.
const clinic = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: site.name,
  url: site.url,
  telephone: site.phone,
  image: `${site.url}/images/building.jpg`,
  logo: `${site.url}/images/logo.png`,
  address: { "@type": "PostalAddress", streetAddress: "Menarol Building, Fikremariam Aba Techan St", addressLocality: "Addis Ababa", addressCountry: "ET" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:30", closes: "18:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:30", closes: "17:00" },
  ],
  hasMap: site.directions,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinic) }} />
        <LangSync />
        <Header />
        <main>{children}</main>
        <Footer />
        <div className="fixed inset-x-0 bottom-0 z-20 flex gap-2 border-t border-line bg-cream p-3 sm:hidden">
          <a href={site.tel} className="btn flex-1"><T k="Call" /></a>
          <a href={site.directions} className="btn-light flex-1" target="_blank" rel="noreferrer"><T k="Directions" /></a>
        </div>
      </body>
    </html>
  );
}
