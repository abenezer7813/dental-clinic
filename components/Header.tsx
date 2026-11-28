"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";

// Links shown directly in the header; everything else goes under "More".
const primaryHrefs = ["/", "/departments/", "/implant-center/", "/technology/", "/contact/"];
const primary = nav.filter(([, href]) => primaryHrefs.includes(href));
const more = nav.filter(([, href]) => !primaryHrefs.includes(href));

export default function Header() {
  const path = usePathname();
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
    <Link href={href} onClick={() => { setMenu(false); setDropdown(false); }}
      aria-current={path === href ? "page" : undefined}
      className={`inline-block whitespace-nowrap border-b-2 py-2 transition-colors hover:text-gold-dark ${path === href ? "border-gold font-medium" : "border-transparent"} ${extra}`}>
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-cream">
      <div className="wrap flex items-center justify-between gap-4 py-2">
        <Link href="/" className="flex items-center gap-3">
          <img src="/images/logo.png" alt="" className="h-16 w-auto" />
          <span className="whitespace-nowrap leading-tight">
            <span className="block text-lg font-medium">Dr. Emebet</span>
            <span className="block text-sm font-medium text-gold-dark">Special Dental Clinic</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-8">
            {primary.map(([label, href]) => <li key={href}>{link(label, href)}</li>)}
            <li ref={dropdownRef} className="relative">
              <button type="button" aria-expanded={dropdown} aria-controls="more-menu" onClick={() => setDropdown(!dropdown)}
                className={`flex cursor-pointer items-center gap-1 border-b-2 py-2 transition-colors hover:text-gold-dark ${more.some(([, h]) => h === path) ? "border-gold font-medium" : "border-transparent"}`}>
                More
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
          <a href={site.tel} className="btn hidden whitespace-nowrap sm:inline-flex">Call us</a>
          <button type="button" className="btn-light lg:hidden" aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(!menu)}>
            {menu ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menu && (
        <nav id="mobile-menu" aria-label="Mobile" className="drop-in max-h-[65vh] overflow-y-auto border-t border-line lg:hidden">
          <ul className="wrap flex flex-col py-2">
            {nav.map(([label, href]) => <li key={href}>{link(label, href)}</li>)}
          </ul>
        </nav>
      )}
    </header>
  );
}
