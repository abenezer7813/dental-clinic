import { pageMeta } from "@/lib/seo";
import T from "@/components/T";
import Slide from "@/components/Slide";
import Count from "@/components/Count";
import Rows from "@/components/Rows";
import Img from "@/components/Img";
import Link from "@/components/LocalLink";
import { Cards, Section, Visit } from "@/components/ui";
import { site } from "@/lib/site";
import { PhoneIcon, PinIcon } from "@/components/Icons";

export const metadata = pageMeta("/");

const stats = [["30+", "Years of dental and oral care"], ["15+", "Areas of specialization"], ["70+", "Team members"], ["1,000+", "Implant procedures completed"]];
const centers = [
  ["/implant-center/", "cbct", "Advanced Implantology and Oral Rehabilitation", "From single implants to full mouth reconstruction, planned from diagnosis to long-term maintenance."],
  ["/technology/", "digital-design", "Advanced Clinical Technology", "CBCT imaging, intraoral scanning, CAD CAM milling and 3D printing in house."],
  ["/laser/", "", "Laser Oral Medicine and Neurosensory Care", "Laser oral surgery, laser endodontics, photobiomodulation and care for orofacial pain."],
];
const departments = [
  ["Implantology & Oral Surgery", "Implant placement, bone reconstruction and full mouth rehabilitation."],
  ["Prosthodontics", "Crowns, bridges, veneers, dentures and full mouth rehabilitation."],
  ["Endodontics", "Root canal treatment, retreatment and complex cases."],
  ["Orthodontics", "Fixed and removable appliances, including ED Aligners."],
  ["Periodontics", "Care for the gums and supporting tissues of teeth and implants."],
  ["Pediatric Dentistry", "Care for infants, children and adolescents."],
];

export default function Home() {
  return (
    <>
      <section className="py-14">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div className="enter-left">
            <p className="text-sm font-medium uppercase tracking-wide text-gold-dark"><T k={"Addis Ababa · Multidisciplinary care"} /></p>
            <h1 className="mt-3 text-4xl leading-tight md:text-6xl"><T k={"Welcome to"} /> <T k={site.name} /></h1>
            <p className="display mt-5 border-l-2 border-gold pl-4 text-xl text-gold-dark"><T k={site.motto} /></p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={site.tel} className="btn"><PhoneIcon className="h-5 w-5 text-gold" /><T k={"Call us"} /></a>
              <a href={site.directions} className="btn-light" target="_blank" rel="noreferrer"><PinIcon className="h-5 w-5 text-gold-dark" /><T k={"Get directions"} /></a>
            </div>
          </div>
          <div className="enter-right framed">
            <div><Img src="/images/building.jpg" alt="The building that houses the clinic" className="h-[30rem] w-full object-cover" /></div>
          </div>
        </div>
        <div className="wrap mt-14">
        <Rows as="dl" className="grid grid-cols-2 gap-y-8 rounded-lg border-y-4 border-gold bg-ink px-4 py-10 text-center text-white lg:grid-cols-4">
          {stats.map(([n, l]) => (
            <div key={l} className="flex flex-col px-3 lg:border-l lg:border-gold/30 lg:first:border-l-0">
              <dt className="order-2 mt-1"><T k={l} /></dt><dd className="display text-4xl text-gold md:text-5xl"><Count value={n} /></dd>
            </div>
          ))}
        </Rows>
        </div>
      </section>

      <Section tone="white">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Slide from="left" className="framed">
            <div><Img src="/images/team.jpg" alt="Members of the clinic team" className="w-full" /></div>
          </Slide>
          <Slide from="right" className="space-y-4">
            <h2 className="text-3xl md:text-4xl"><T k={"Three decades of advanced dental and oral care"} /></h2>
            <p><T k={"For more than three decades, Dr. Emebet Clinic has helped shape the standard of advanced dental and oral care in Ethiopia and across Africa."} /></p>
            <p><T k={"What began with a vision and personal dedication to elevate dentistry has grown into a multidisciplinary center bringing together more than 15 areas of specialization and a team of over 70 specialists, clinicians, dental technicians, nurses, assistants and healthcare professionals."} /></p>
            <p><T k={"Patients have travelled to us from across Ethiopia, Africa and abroad for specialist consultation, advanced treatment and long-term oral healthcare."} /></p>
          </Slide>
        </div>
      </Section>

      <Section label="Specialized centers" title="Three centers of clinical focus">
        <Rows className="grid gap-4 md:grid-cols-3">
          {centers.map(([href, img, title, text]) => (
            <Link key={href} href={href} className="card block hover:border-gold">
              {img
                ? <div className="machine rounded p-2"><Img src={`/images/${img}.jpg`} alt="" className="h-48 w-full object-contain" /></div>
                : <div aria-hidden="true" className="flex h-52 items-center justify-center rounded bg-cream text-6xl text-gold">✳</div>}
              <h3 className="mt-4 text-xl font-medium"><T k={title} /></h3>
              <p className="mt-2"><T k={text} /></p>
            </Link>
          ))}
        </Rows>
      </Section>

      <Section tone="sand" label="Clinical departments" title="Comprehensive multidisciplinary care">
        <Cards items={departments} />
        <Link href="/departments/" className="mt-6 inline-block font-medium text-gold-dark"><T k={"View all departments →"} /></Link>
      </Section>

      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          <Slide from="left" className="card">
            <h2 className="text-2xl font-medium"><T k={"Community Reach Out Program"} /></h2>
            <p className="my-4"><T k={"We provide free dental and oral treatment to more than 500 patients every year, prioritizing individuals and families who may not otherwise have access to the care they need."} /></p>
            <Link href="/insurance-community/#community" className="btn"><T k={"Learn more"} /></Link>
          </Slide>
          <Slide from="right" className="card">
            <h2 className="text-2xl font-medium"><T k={"Insurance and corporate care"} /></h2>
            <p className="my-4"><T k={"Our institutional partners include Ethiopian Airlines and UNHCR, together with multiple insurance companies, corporations and organizations."} /></p>
            <Link href="/insurance-community/" className="btn"><T k={"Check your coverage"} /></Link>
          </Slide>
        </div>
      </Section>
      <Visit />
    </>
  );
}
