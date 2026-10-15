import { SectionHeading, wrap } from "./ui";

const points = [
  { t: "Practical learning", c: "bg-sky" },
  { t: "Experimentation", c: "bg-leaf" },
  { t: "Problem-solving", c: "bg-sun" },
  { t: "Understanding AI output", c: "bg-brand" },
];

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className={`${wrap} grid gap-10 lg:grid-cols-2`}>
        <div>
          <SectionHeading title="About the workshop" />
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/80">
            AI-assisted web development means using AI tools to help plan, write, and improve the pages of a website. You describe what you want, the AI suggests a result, and you decide whether it is right.
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/80">
            This workshop introduces that way of working through hands-on practice. The aim is not just to get an answer from an AI, but to understand it, test it, and make it better.
          </p>
        </div>
        <ul className="grid content-center gap-3 sm:grid-cols-2">
          {points.map((p) => (
            <li key={p.t} className="flex items-center gap-3 rounded-xl border border-ink/10 bg-white p-4 font-semibold">
              <span aria-hidden className={`h-10 w-2 rounded-full ${p.c}`} />{p.t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
