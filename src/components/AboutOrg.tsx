import { site } from "@/config/site";
import { SectionHeading, wrap } from "./ui";

export default function AboutOrg() {
  return (
    <section id="about-us" className="py-16 sm:py-24">
      <div className={wrap}>
        <SectionHeading title={`About ${site.name}`} />
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/80">{site.aboutOrg}</p>
      </div>
    </section>
  );
}
