"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isAmharic } from "@/lib/i18n";

export default function LangSync() {
  const path = usePathname();
  useEffect(() => { document.documentElement.lang = isAmharic(path) ? "am" : "en"; }, [path]);
  return null;
}
