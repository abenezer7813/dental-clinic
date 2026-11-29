import T from "@/components/T";
import type { Metadata } from "next";
import Gallery from "./Gallery";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Clinical Cases" };

export default function Cases() {
  return (
    <>
      <PageHero label="X-rays" title="Clinical Cases">
        <p><T k={"Select an X-ray to see it larger."} /></p>
      </PageHero>
      <Section tone="dark" title="Implants">
        <Gallery items={[["case-1", "Implants in the upper and lower jaws"], ["case-2", "Implant supported bridges in the upper and lower jaws"]]} />
      </Section>
      <Section tone="dark" title="Root canal">
        <Gallery items={[["case-3", "Root canal treatment of an upper tooth"], ["case-4", "Root canal treatment of a lower tooth"]]} />
      </Section>
    </>
  );
}
