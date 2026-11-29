import T from "@/components/T";
import type { Metadata } from "next";
import { Cards, PageHero, Section } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Insurance & Community" };

// TODO: the clinic's three links (coverage, partnership, registration) are not provided yet,
// so these buttons call the clinic for now.
export default function Insurance() {
  return (
    <>
      <PageHero label="Accessibility and corporate care" title="Insurance & Community">
        <p><T k={"Our goal is to make advanced dental and oral care available to as many patients as possible through responsible pricing, partnerships, insurance coverage and corporate programs."} /></p>
      </PageHero>
      <Section tone="white" title="Our partners">
        <Cards items={[["Ethiopian Airlines", "Longstanding institutional partner."], ["UNHCR", "Longstanding institutional partner."], ["Insurers and corporations", "Multiple insurance companies, corporations and organizations."]]} />
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={site.tel} className="btn"><T k={"Call to check your coverage"} /></a>
          <a href={site.tel} className="btn-light"><T k={"Call to become a partner"} /></a>
        </div>
      </Section>
      <div id="community" className="scroll-mt-24">
        <Section title="Community Reach Out Program">
          <div className="max-w-3xl space-y-4">
            <p><T k={"Through our annual program we provide free dental and oral treatment to more than 500 patients every year, prioritizing individuals and families who may not otherwise have access to the treatment they need."} /></p>
            <p><T k={"If you or someone you know is in genuine need, we invite you to register. Our team reviews applications for upcoming community care initiatives."} /></p>
            <a href={site.tel} className="btn"><T k={"Call to register"} /></a>
          </div>
        </Section>
      </div>
    </>
  );
}
