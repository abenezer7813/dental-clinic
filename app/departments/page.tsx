import { pageMeta } from "@/lib/seo";
import T from "@/components/T";
import Slide from "@/components/Slide";
import Link from "@/components/LocalLink";
import { Cards, PageHero, Section } from "@/components/ui";

export const metadata = pageMeta("/departments/");

const departments = [
  ["Implantology & Oral Surgery", "Implant placement, bone reconstruction and full mouth rehabilitation."],
  ["Endodontics", "Root canal treatment and retreatment, complex canal anatomy, infected and calcified canals, with laser assisted techniques where indicated."],
  ["Periodontics", "Diagnosis, prevention and treatment of diseases of the gums and supporting tissues of teeth and implants."],
  ["Orthodontics & Dentofacial Orthopedics", "Fixed orthodontics, removable appliances, aesthetic systems and our ED Aligners, produced in house."],
  ["Pediatric Dentistry", "Preventive, restorative, developmental and surgical oral healthcare for infants, children and adolescents."],
  ["Geriatric Dentistry", "Specialized care for older adults, including tooth loss, gum disease, dry mouth and complex prosthetic needs."],
  ["Restorative & Operative Dentistry", "Composite restorations, inlays, onlays, post and core restorations and tooth reconstruction."],
  ["Cosmetic & Aesthetic Dentistry", "Whitening, bonding, veneers, aesthetic crowns, gum contouring and digital smile planning."],
  ["Oral Medicine & Oral Pathology", "Diagnosis and management of diseases of the oral mucosa, jaws, salivary structures and surrounding tissues."],
  ["Preventive Oral Oncology", "Prevention, screening, early recognition and management pathways for potentially malignant disorders and early oral malignancy."],
  ["Orofacial Pain & TMJ Disorders", "Jaw joint disorders, chewing muscle problems, chronic facial pain and neuropathic pain."],
  ["Oral & Maxillofacial Radiology", "Digital radiography and 3D CBCT imaging for diagnosis and treatment planning."],
  ["Special Care & Medically Complex Dentistry", "Coordinated care for patients whose health conditions, medications, disabilities or age need modified treatment planning."],
  ["General & Preventive Dentistry", "Examinations, cleaning, oral hygiene programs, fluoride therapy, sealants and routine care for all ages."],
];

export default function Departments() {
  return (
    <>
      <PageHero label="15+ areas of specialization" title="Departments & Clinical Services">
        <p><T k={"Preventive care, restorative dentistry, specialist treatment, advanced surgery, oral medicine, diagnostics and complex rehabilitation within one institution."} /></p>
      </PageHero>
      <Section tone="white" label="More than three decades of restorative excellence" title="Prosthodontics & Advanced Oral Rehabilitation">
        <Slide from="left" className="max-w-3xl space-y-4">
          <p><T k={"One of our longest standing departments. We provide zirconia and ceramic crowns and bridges, veneers, inlays, onlays, implant supported restorations, complete and partial dentures and full mouth rehabilitation."} /></p>
          <p><T k={"Our specialists work directly with our in house laboratory, which keeps close control over fit, function, aesthetics and final quality."} /></p>
        </Slide>
      </Section>
      <Section title="All departments">
        <Cards items={departments} />
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/implant-center/" className="btn-light"><T k={"Implant Center"} /></Link>
          <Link href="/laser/" className="btn-light"><T k={"Laser Center"} /></Link>
        </div>
      </Section>
    </>
  );
}
