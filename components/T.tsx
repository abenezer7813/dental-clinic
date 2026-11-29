"use client";
import { usePathname } from "next/navigation";
import { am } from "@/lib/am";
import { isAmharic } from "@/lib/i18n";

/** Shows the English text as written, or its Amharic translation on /am pages. */
export default function T({ k }: { k: string }) {
  return <>{isAmharic(usePathname()) ? am[k] ?? k : k}</>;
}
