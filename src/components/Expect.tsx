import { SectionHeading, wrap } from "./ui";

const items = [
  { t: "Explore AI-assisted website creation", c: "border-sky" },
  { t: "See how AI can help with website design and code", c: "border-leaf" },
  { t: "Understand the basics of how webpages are structured and styled", c: "border-sun" },
  { t: "Experiment with prompts and refine AI-generated results", c: "border-brand" },
  { t: "Practise spotting and correcting errors", c: "border-sky" },
  { t: "Work towards creating a simple website", c: "border-leaf" },
];

export default function Expect() {
  return (
    <section id="learn" className="bg-white py-16 sm:py-24">
      <div className={wrap}>
        <SectionHeading title="What participants can expect" intro="Participants will have the opportunity to:" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((i) => (
            <li key={i.t} className={`rounded-2xl border-t-4 bg-paper p-6 text-lg font-semibold leading-snug ${i.c}`}>{i.t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
