"use client";
import { useEffect, useRef, useState } from "react";

/** Counts up from zero to a value like "30+" or "1,000+" when it scrolls into view. */
export default function Count({ value }: { value: string }) {
  const target = Number(value.replace(/\D/g, ""));
  const suffix = value.replace(/[\d,]/g, "");
  const [shown, setShown] = useState(target); // the real number is in the page without JavaScript
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    setShown(0);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 1600, 1);
        setShown(Math.round(target * (1 - (1 - progress) ** 3))); // fast, then slows down
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); setShown(target); };
  }, [target]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">{shown.toLocaleString("en-US")}{suffix}</span>
      <span className="sr-only">{value}</span>
    </>
  );
}
