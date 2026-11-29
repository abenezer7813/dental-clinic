"use client";
import { usePathname } from "next/navigation";
import { am } from "@/lib/am";
import { isAmharic } from "@/lib/i18n";

export default function Img({ alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement> & { alt: string }) {
  return <img {...props} alt={isAmharic(usePathname()) ? am[alt] ?? alt : alt} />;
}
