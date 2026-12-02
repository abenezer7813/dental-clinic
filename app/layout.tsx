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
import { PhoneIcon, PinIcon } from "@/components/Icons";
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
        <div className="fixed bottom-4 right-4 z-20 flex flex-col gap-3 sm:hidden">
          <a href={site.directions} target="_blank" rel="noreferrer"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-white text-gold-dark shadow-lg">
            <PinIcon className="h-6 w-6" /><span className="sr-only"><T k="Directions" /></span>
          </a>
          <a href={site.tel} className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-gold shadow-lg">
            <PhoneIcon className="h-6 w-6" /><span className="sr-only"><T k="Call" /></span>
          </a>
        </div>
      </body>
    </html>
  );
}
