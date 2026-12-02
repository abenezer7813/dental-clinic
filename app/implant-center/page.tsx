import { pageMeta } from "@/lib/seo";
import T from "@/components/T";
import { Cards, PageHero, Section } from "@/components/ui";
import { site } from "@/lib/site";
import { PhoneIcon } from "@/components/Icons";

export const metadata = pageMeta("/implant-center/");

const scope = [
  ["Implant procedures", "Conventional, immediate and multiple implants; full arch and full mouth reconstruction; immediate rehabilitation; mini, short, angulated, zygomatic and pterygoid implants."],
  ["Bone reconstruction", "Guided bone regeneration, ridge augmentation, ridge expansion and splitting, socket reconstruction, and crestal and lateral sinus lifts."],
  ["Complex cases", "Evaluation for patients with extensive bone loss, long-term tooth loss, previous surgical complications or other anatomical limitations."],
];
const steps = [
  ["1. Diagnosis", "Assessment with 3D imaging."],
  ["2. Planning", "Digital treatment planning, with the final restoration considered before surgery."],
  ["3. Surgery", "Implant placement and any tissue reconstruction needed."],
  ["4. Restoration and maintenance", "Prosthetic restoration and long-term care."],
];

export default function ImplantCenter() {
  return (
    <>
      <PageHero label="Implant and oral rehabilitation center" title="Advanced Implantology and Oral Rehabilitation">
        <p><T k={"More than 1,000 successfully completed implant procedures."} /></p>
        <p><T k={"Successful implant dentistry requires an understanding of bone, soft tissue, biomechanics, prosthetic design and long-term function. Our surgical specialists, restorative clinicians and dental technicians work on each case together."} /></p>
      </PageHero>
      <Section tone="white" label="Clinical scope" title="From simple placement to advanced reconstruction"><Cards items={scope} /></Section>
      <Section title="How treatment works"><Cards items={steps} /></Section>
      <Section tone="sand" title="Systems and materials">
        <p className="max-w-3xl"><T k={"We use German manufactured Alpha Dent implant systems, regenerative materials from ZimVie (formerly Zimmer Biomet Dental) and other European partners. Material selection depends on the defect, the surgical technique and the long-term restorative plan."} /></p>
      </Section>
      <Section tone="white" label="Department leadership" title="Dr. Leul Abiy">
        <p><T k={"Board Certified Implantologist · Chief Senior Oral Surgeon · Head of Oral Surgery Department"} /></p>
        <a href={site.tel} className="btn mt-6"><PhoneIcon className="h-5 w-5 text-gold" /><T k={"Call us"} /></a>
      </Section>
    </>
  );
}
