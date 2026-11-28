"use client";
import { useEffect, useRef } from "react";

// Fades content in as it scrolls into view. Content stays visible without JavaScript
// and for people who have asked their device to reduce motion.
export default function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen
    el.classList.add("reveal-hidden");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.remove("reveal-hidden");
        observer.disconnect();
      }
    }, { rootMargin: "0px 0px -40px 0px" });
    observer.observe(el);
    return () => { observer.disconnect(); el.classList.remove("reveal-hidden"); };
  }, []);

  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}
