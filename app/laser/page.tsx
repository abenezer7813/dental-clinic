import { pageMeta } from "@/lib/seo";
import T from "@/components/T";
import { Cards, PageHero, Section } from "@/components/ui";
import { site } from "@/lib/site";
import { PhoneIcon } from "@/components/Icons";

export const metadata = pageMeta("/laser/");

const services = [
  ["Orofacial pain and neurosensory disorders", "Photobiomodulation protocols as part of managing trigeminal neuralgia, neuropathic orofacial pain, altered sensation after procedures and selected nerve disturbances."],
  ["Laser endodontics", "Laser assisted disinfection, management of complex infections, selected vital pulp procedures and treatment of tooth sensitivity."],
  ["Laser oral and periodontal surgery", "Soft tissue excision, biopsy, benign lesions, frenectomy, gum procedures and selected hard tissue applications."],
  ["Photobiomodulation", "Supportive care for pain and swelling after surgery, wound healing, mouth ulcers, jaw and muscle pain, and oral mucositis."],
];

export default function Laser() {
  return (
    <>
      <PageHero label="Center for laser oral medicine" title="Laser Oral Medicine, Photobiomodulation & Neurosensory Care">
        <p><T k={"A dedicated center bringing together surgical laser technology, light based therapy, endodontics, oral medicine and neurosensory care."} /></p>
      </PageHero>
      <Section tone="white" title="What the center treats">
        <Cards items={services} />
        <p className="mt-6"><T k={"Suitability for any treatment is decided after a clinical examination."} /></p>
        <a href={site.tel} className="btn mt-6"><PhoneIcon className="h-5 w-5 text-gold" /><T k={"Call us"} /></a>
      </Section>
    </>
  );
}
