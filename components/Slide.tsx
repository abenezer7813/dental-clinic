"use client";
import { useEffect, useRef } from "react";

/** Slides its content in from the left or right as it scrolls into view. */
export default function Slide({ from, className = "", children }: {
  from: "left" | "right"; className?: string; children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add(`slide-from-${from}`);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      el.classList.add("slide-in");
      el.classList.remove(`slide-from-${from}`);
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => { observer.disconnect(); el.classList.remove(`slide-from-${from}`, "slide-in"); };
  }, [from]);

  return <div ref={ref} className={className}>{children}</div>;
}
