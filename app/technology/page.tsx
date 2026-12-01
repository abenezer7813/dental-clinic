import { pageMeta } from "@/lib/seo";
import T from "@/components/T";
import Slide from "@/components/Slide";
import Img from "@/components/Img";
import { PageHero, Section } from "@/components/ui";

export const metadata = pageMeta("/technology/");

const rows = [
  { title: "Zfx Inhouse5x CAD CAM", images: ["zfx-mill"], text: "Introduced by Dr. Emebet Clinic as the first of its kind in Ethiopia. This German engineered five axis milling system works wet and dry. Our laboratory can make more than 200 prosthetic units in a full production day, including zirconia crowns and bridges, veneers, inlays, onlays and implant supported prostheses." },
  { title: "3D printing and ED Aligners", images: ["printer"], text: "Our NextDent printer produces accurate dental models, including those for our ED Aligners, which our orthodontic team plans and we produce in house." },
  { title: "CBCT imaging", images: ["cbct"], text: "Cone Beam Computed Tomography gives a three dimensional view of teeth, jaws, bone, sinuses, impacted teeth and potential implant sites before treatment begins." },
  { title: "Scanning and virtual planning", images: ["digital-design", "zfx-scanner"], text: "Intraoral scanners capture detailed digital impressions and are a more comfortable alternative to many conventional impressions. Our specialists use software for implant planning, smile design, prosthetic design and aligner development." },
];

export default function Technology() {
  return (
    <>
      <PageHero label="Center for advanced clinical technology" title="Technology designed around better planning">
        <p><T k={"Diagnosis, treatment planning, digital design, manufacturing and 3D printing connected within one institution."} /></p>
      </PageHero>
      {rows.map((r, i) => (
        <Section key={r.title} tone={i % 2 ? "cream" : "white"}>
          <div className="grid items-center gap-8 md:grid-cols-2">
            <Slide from={i % 2 ? "right" : "left"} className={i % 2 ? "md:order-2" : ""}>
              <h2 className="text-2xl font-medium"><T k={r.title} /></h2>
              <p className="mt-3"><T k={r.text} /></p>
            </Slide>
            <Slide from={i % 2 ? "left" : "right"} className="grid gap-4">
              {r.images.map((n) => (
                <div key={n} className="machine rounded-lg border border-line bg-white p-5">
                  <Img src={`/images/${n}.jpg`} alt={r.title} loading="lazy" className="h-72 w-full object-contain" />
                </div>
              ))}
            </Slide>
          </div>
        </Section>
      ))}
      <Section tone="white" title="Advanced diagnosis. Intelligent planning. Precision treatment.">
        <p><T k={"Technology does not replace clinical expertise. It lets our specialists work with more information, consistency and precision."} /></p>
      </Section>
    </>
  );
}
