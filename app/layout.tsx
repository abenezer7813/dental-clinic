import type { Metadata } from "next";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/noto-sans-ethiopic/400.css";
import "@fontsource/noto-sans-ethiopic/500.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LangSync from "@/components/LangSync";
import T from "@/components/T";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: "Multidisciplinary dental and oral care in Addis Ababa. " + site.motto,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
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
