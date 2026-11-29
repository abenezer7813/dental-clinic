"use client";
import { useEffect, useRef } from "react";

/** A grid whose cards appear one row after another as they scroll into view. */
export default function Rows({ as: Tag = "div", className, children }: {
  as?: "div" | "dl"; className: string; children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const grid = ref.current;
    if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(grid.children) as HTMLElement[];
    cards.forEach((card) => card.classList.add("row-hidden"));

    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
      // Cards with the same top edge are one row, whatever the screen width.
      const tops = [...new Set(visible.map((card) => card.offsetTop))].sort((a, b) => a - b);
      visible.forEach((card) => {
        observer.unobserve(card);
        card.style.animationDelay = `${tops.indexOf(card.offsetTop) * 220}ms`;
        card.classList.replace("row-hidden", "row-appear");
        card.addEventListener("animationend", () => {
          card.classList.remove("row-appear");
          card.style.animationDelay = "";
        }, { once: true });
      });
    }, { threshold: 0.15 });
    cards.forEach((card) => observer.observe(card));

    return () => {
      observer.disconnect();
      cards.forEach((card) => card.classList.remove("row-hidden", "row-appear"));
    };
  }, []);

  return <Tag ref={ref as React.Ref<never>} className={className}>{children}</Tag>;
}
