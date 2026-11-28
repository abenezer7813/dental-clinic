import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t-2 border-gold bg-ink pb-24 pt-12 text-white sm:pb-12">
      <div className="wrap grid gap-8 md:grid-cols-3">
        <div>
          <p className="text-lg font-medium">{site.name}</p>
          <p className="mt-2 text-gold">{site.motto}</p>
        </div>
        <ul className="space-y-2">
          {nav.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
        </ul>
        <address className="space-y-2 not-italic">
          <p>{site.address}</p>
          <p><a href={site.tel}>{site.phone}</a></p>
          {site.hours.map(([d, h]) => <p key={d}>{d}: {h}</p>)}
        </address>
      </div>
    </footer>
  );
}
