"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localHref } from "@/lib/i18n";

/** A link that stays in the visitor's current language. */
export default function LocalLink({ href, ...props }: Omit<React.ComponentProps<typeof Link>, "href"> & { href: string }) {
  return <Link href={localHref(href, usePathname())} {...props} />;
}
