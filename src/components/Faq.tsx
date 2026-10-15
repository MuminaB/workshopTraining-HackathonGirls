import { site } from "@/config/site";
import { SectionHeading, wrap } from "./ui";

export default function Faq() {
  return (
    <section id="faq" className="bg-white py-16 sm:py-24">
      <div className={wrap}>
        <SectionHeading title="Frequently asked questions" />
        <div className="mt-8 max-w-3xl divide-y divide-ink/10 border-y border-ink/10">
          {site.faq.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 text-lg font-semibold">
                {f.q}
                <span aria-hidden className="plus text-2xl leading-none text-brand transition-transform">+</span>
              </summary>
              <p className="pb-5 pr-8 leading-relaxed text-ink/80">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
