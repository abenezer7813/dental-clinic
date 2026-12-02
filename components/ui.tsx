import T from "@/components/T";
import Reveal from "@/components/Reveal";
import Rows from "@/components/Rows";
import Slide from "@/components/Slide";
import { site } from "@/lib/site";
import { PhoneIcon, PinIcon } from "@/components/Icons";

export function Section({ children, tone = "cream", label, title }: {
  children?: React.ReactNode; tone?: "cream" | "white" | "sand" | "dark"; label?: string; title?: string;
}) {
  const bg = { cream: "bg-cream", white: "bg-white", sand: "bg-sand", dark: "bg-ink text-white" }[tone];
  return (
    <section className={`${bg} py-16`}>
      <Reveal className="wrap">
        {label && <p className={`text-sm font-medium uppercase tracking-wide ${tone === "dark" ? "text-gold" : "text-gold-dark"}`}><T k={label} /></p>}
        {title && (
          <>
            <h2 className="mt-1 text-3xl md:text-4xl"><T k={title} /></h2>
            <div className="ornament" aria-hidden="true"><span /></div>
          </>
        )}
        {children}
      </Reveal>
    </section>
  );
}

export function PageHero({ label, title, children }: { label: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="page-hero relative overflow-hidden border-b border-line py-16">
      <div className="wrap rise">
        <p className="text-sm font-medium uppercase tracking-wide text-gold-dark"><T k={label} /></p>
        <h1 className="mt-2 max-w-3xl text-4xl font-medium md:text-5xl"><T k={title} /></h1>
        <div className="mt-4 max-w-2xl space-y-3 text-lg">{children}</div>
        <div className="ornament !mb-0" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}

export function Cards({ items }: { items: string[][] }) {
  return (
    <Rows className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([title, text]) => (
        <article key={title} className="card border-t-2 border-t-gold">
          <h3 className="text-xl font-medium"><T k={title} /></h3>
          <p className="mt-2"><T k={text} /></p>
        </article>
      ))}
    </Rows>
  );
}

export function Visit() {
  return (
    <Section tone="white" label="Visit us" title="Location, contact and hours">
      <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        <Slide from="left">
          <iframe src={site.mapEmbed} title="Map to the clinic" loading="lazy" className="h-96 w-full rounded-lg border border-line" />
        </Slide>
        <Slide from="right" className="card space-y-3">
          <p className="font-medium"><T k={site.address} /></p>
          <p><a href={site.tel} className="text-xl font-medium">{site.phone}</a></p>
          <dl>{site.hours.map(([d, h]) => <div key={d} className="flex justify-between gap-4"><dt><T k={d} /></dt><dd><T k={h} /></dd></div>)}</dl>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={site.tel} className="btn"><PhoneIcon className="h-5 w-5 text-gold" /><T k={"Call us"} /></a>
            <a href={site.directions} className="btn-light" target="_blank" rel="noreferrer"><PinIcon className="h-5 w-5 text-gold-dark" /><T k={"Get directions"} /></a>
          </div>
        </Slide>
      </div>
    </Section>
  );
}
