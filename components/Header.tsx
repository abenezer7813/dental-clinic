"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-cream">
      <div className="wrap flex items-center justify-between gap-4 py-2">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/images/logo.png" alt="" className="h-16 w-auto" />
          <span className="leading-tight">
            <span className="block text-lg font-medium">Dr. Emebet</span>
            <span className="block text-sm font-medium text-gold-dark">Special Dental Clinic</span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <a href={site.tel} className="btn hidden sm:inline-flex">Call us</a>
          <button className="btn-light xl:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <nav id="menu" aria-label="Main" className={`${open ? "block" : "hidden"} border-t border-line xl:block`}>
        <ul className="wrap flex flex-col py-2 xl:flex-row xl:justify-between">
          {nav.map(([label, href]) => (
            <li key={href}>
              <Link href={href} onClick={() => setOpen(false)} aria-current={path === href ? "page" : undefined}
                className={`inline-block border-b-2 py-2 ${path === href ? "border-gold font-medium" : "border-transparent"}`}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
