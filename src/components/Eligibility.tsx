import { SectionHeading, wrap } from "./ui";

export default function Eligibility() {
  return (
    <section id="who" className="py-16 sm:py-20">
      <div className={wrap}>
        <SectionHeading title="Who can apply?" />
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/80">
          This workshop is for <strong>girls and women</strong> aged 18 and above who are interested in exploring web development and learning how AI can support the development process. 
          No prior coding experience is required. Whether you're completely new to web development or simply curious about using AI to build websites, you're welcome to apply.
        </p>
      </div>
    </section>
  );
}
