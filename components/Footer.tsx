import T from "@/components/T";
import Link from "@/components/LocalLink";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t-4 border-gold bg-ink pb-24 pt-14 text-white sm:pb-8">
      <div className="wrap grid gap-10 md:grid-cols-3">
        <div>
          <span className="inline-block rounded-lg bg-white p-2"><img src="/images/logo.png" alt="" className="h-20 w-auto" /></span>
          <p className="display mt-4 text-xl"><T k={site.name} /></p>
          <p className="mt-2 text-gold"><T k={site.motto} /></p>
        </div>
        <ul className="grid grid-cols-2 content-start gap-x-6 gap-y-3">
          {nav.map(([label, href]) => (
            <li key={href}><Link href={href} className="inline-block transition-all hover:translate-x-1 hover:text-gold"><T k={label} /></Link></li>
          ))}
        </ul>
        <address className="space-y-2 not-italic">
          <p><T k={site.address} /></p>
          <p><a href={site.tel} className="text-xl text-gold">{site.phone}</a></p>
          {site.hours.map(([d, h]) => <p key={d}><T k={d} />: <T k={h} /></p>)}
        </address>
      </div>
      <p className="wrap mt-10 border-t border-white/15 pt-6 text-sm text-white/70">
        © {new Date().getFullYear()} <T k={site.name} />
      </p>
    </footer>
  );
}
