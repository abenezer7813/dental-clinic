import { pageMeta } from "@/lib/seo";
import T from "@/components/T";
import Img from "@/components/Img";
import { PageHero, Section, Visit } from "@/components/ui";

export const metadata = pageMeta("/contact/");

export default function Contact() {
  return (
    <>
      <PageHero label="Visit and reach us" title="Contact"><p><T k={"Call our reception or visit us during opening hours."} /></p></PageHero>
      <Visit />
      <Section title="Inside the clinic">
        <div className="flex flex-wrap gap-4">
          <Img src="/images/reception.jpg" alt="Reception desk" className="rounded-lg" />
          <Img src="/images/treatment-room.jpg" alt="Treatment room" className="h-[270px] w-auto rounded-lg" />
        </div>
      </Section>
    </>
  );
}
