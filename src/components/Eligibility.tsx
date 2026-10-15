import { SectionHeading, wrap } from "./ui";

export default function Eligibility() {
  return (
    <section id="who" className="py-16 sm:py-20">
      <div className={wrap}>
        <SectionHeading title="Who can apply?" />
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/80">
          This workshop is for <strong>girls and women</strong>. Age eligibility and any additional application requirements will be announced once the organisers have finalised them.
        </p>
      </div>
    </section>
  );
}
