"use client";
import Link from "next/link";
import T from "@/components/T";
import { isAmharic, localHref, switchPath } from "@/lib/i18n";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { am } from "@/lib/am";
import { nav, site } from "@/lib/site";
import { PhoneIcon } from "@/components/Icons";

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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const pointer = useRef("");
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const menuLabel = menu ? "Close" : "Menu";

  // Mouse: opens on hover. The short delay forgives the pointer slipping off for a moment.
  const hover = (type: string, open: boolean) => {
    if (type !== "mouse") return;
    clearTimeout(closeTimer.current);
    if (open) setDropdown(true);
    else closeTimer.current = setTimeout(() => setDropdown(false), 200);
  };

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
    <header className={`sticky top-0 z-20 border-b border-gold/50 bg-warm ${scrolled ? "scrolled" : ""}`}>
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
            <li ref={dropdownRef} className="relative"
              onPointerEnter={(e) => hover(e.pointerType, true)}
              onPointerLeave={(e) => hover(e.pointerType, false)}
              onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setDropdown(false); }}>
              {/* Click still works for touch screens and keyboards, which can't hover */}
              <button type="button" aria-expanded={dropdown} aria-controls="more-menu"
                onPointerDown={(e) => { pointer.current = e.pointerType; }}
                onClick={(e) => setDropdown(e.detail > 0 && pointer.current === "mouse" ? true : !dropdown)}
                className={`flex cursor-pointer items-center gap-1 border-b-2 py-2 transition-colors hover:text-gold-dark ${more.some(([, h]) => h === path) ? "border-gold font-medium" : "border-transparent"}`}>
                <T k="More" />
                <span aria-hidden="true" className={`text-gold-dark transition-transform ${dropdown ? "rotate-180" : ""}`}>▾</span>
              </button>
              {dropdown && (
                // pt-2 instead of a margin, so there is no gap that would close the menu
                <div className="absolute right-0 top-full pt-2">
                  <ul id="more-menu" className="drop-in min-w-56 rounded-lg border border-line bg-white p-2 shadow-lg">
                    {more.map(([label, href]) => <li key={href}>{link(label, href, "mx-2")}</li>)}
                  </ul>
                </div>
              )}
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Globe with both languages; the current one is highlighted and a click switches */}
          <Link href={switchPath(fullPath)} hrefLang={amharic ? "en" : "am"} lang={amharic ? "en" : "am"}
            aria-label={amharic ? "Switch to English" : "ወደ አማርኛ ቀይር"}
            title={amharic ? "English" : "አማርኛ"}
            className="flex h-12 items-center gap-2 whitespace-nowrap rounded-lg border border-line bg-white px-3 transition-colors hover:border-gold">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 text-gold-dark" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
            </svg>
            <span className="hidden text-sm sm:inline">
              <span className={amharic ? "text-ink/50" : "font-medium"}>En</span>
              <span className="text-ink/30"> / </span>
              <span className={amharic ? "font-medium" : "text-ink/50"}>Am</span>
            </span>
          </Link>
          <a href={site.tel} className="btn hidden whitespace-nowrap sm:inline-flex"><PhoneIcon className="h-5 w-5 text-gold" /><T k="Call us" /></a>
          <button type="button" className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border border-line bg-white xl:hidden"
            aria-label={amharic ? am[menuLabel] : menuLabel} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(!menu)}>
            {/* Three bars that turn into a cross when the menu is open */}
            <span aria-hidden="true" className="relative block h-4 w-6">
              <span className={`absolute left-0 h-0.5 w-6 rounded bg-ink transition-all ${menu ? "top-[7px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-[7px] h-0.5 w-6 rounded bg-ink transition-opacity ${menu ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-6 rounded bg-ink transition-all ${menu ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
            </span>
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
