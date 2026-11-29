"use client";
import Link from "next/link";
import T from "@/components/T";
import { isAmharic, localHref, switchPath } from "@/lib/i18n";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";

// Links shown directly in the header; everything else goes under "More".
const primaryHrefs = ["/", "/departments/", "/implant-center/", "/technology/", "/contact/"];
const primary = nav.filter(([, href]) => primaryHrefs.includes(href));
const more = nav.filter(([, href]) => !primaryHrefs.includes(href));

export default function Header() {
  const fullPath = usePathname();
  const amharic = isAmharic(fullPath);
  // The page without its language prefix, for highlighting the current link
  const path = amharic ? switchPath(fullPath) : fullPath;
  const [menu, setMenu] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => { setMenu(false); setDropdown(false); }, [path]);

  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setDropdown(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setDropdown(false); setMenu(false); }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const link = (label: string, href: string, extra = "") => (
    <Link href={localHref(href, fullPath)} onClick={() => { setMenu(false); setDropdown(false); }}
      aria-current={path === href ? "page" : undefined}
      className={`inline-block whitespace-nowrap border-b-2 py-2 transition-colors hover:text-gold-dark ${path === href ? "border-gold font-medium" : "border-transparent"} ${extra}`}>
      <T k={label} />
    </Link>
  );

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-cream">
      <div className="wrap flex items-center justify-between gap-4 py-2">
        <Link href={localHref("/", fullPath)} className="flex items-center gap-3">
          <img src="/images/logo.png" alt="" className="h-16 w-auto" />
          <span className="hidden whitespace-nowrap leading-tight sm:block">
            <span className="block text-lg font-medium"><T k="Dr. Emebet" /></span>
            <span className="block text-sm font-medium text-gold-dark"><T k="Special Dental Clinic" /></span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-6">
            {primary.map(([label, href]) => <li key={href}>{link(label, href)}</li>)}
            <li ref={dropdownRef} className="relative">
              <button type="button" aria-expanded={dropdown} aria-controls="more-menu" onClick={() => setDropdown(!dropdown)}
                className={`flex cursor-pointer items-center gap-1 border-b-2 py-2 transition-colors hover:text-gold-dark ${more.some(([, h]) => h === path) ? "border-gold font-medium" : "border-transparent"}`}>
                <T k="More" />
                <span aria-hidden="true" className={`text-gold-dark transition-transform ${dropdown ? "rotate-180" : ""}`}>▾</span>
              </button>
              {dropdown && (
                <ul id="more-menu" className="drop-in absolute right-0 top-full mt-2 min-w-56 rounded-lg border border-line bg-white p-2 shadow-lg">
                  {more.map(([label, href]) => <li key={href}>{link(label, href, "mx-2")}</li>)}
                </ul>
              )}
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href={switchPath(fullPath)} lang={amharic ? "en" : "am"} hrefLang={amharic ? "en" : "am"} className="btn-light whitespace-nowrap">
            {amharic ? "English" : "አማርኛ"}
          </Link>
          <a href={site.tel} className="btn hidden whitespace-nowrap sm:inline-flex"><T k="Call us" /></a>
          <button type="button" className="btn-light xl:hidden" aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(!menu)}>
            <T k={menu ? "Close" : "Menu"} />
          </button>
        </div>
      </div>

      {menu && (
        <nav id="mobile-menu" aria-label="Mobile" className="drop-in max-h-[65vh] overflow-y-auto border-t border-line xl:hidden">
          <ul className="wrap flex flex-col py-2">
            {nav.map(([label, href]) => <li key={href}>{link(label, href)}</li>)}
          </ul>
        </nav>
      )}
    </header>
  );
}
