import Image from "next/image";
import { site } from "@/config/site";
import { SectionHeading, wrap } from "./ui";

export default function Partners() {
  const { partners } = site;
  return (
    <section id="partners" className="bg-white py-16 sm:py-24">
      <div className={wrap}>
        <SectionHeading title="Our Partners and Supporters" />
        {partners.length > 0 ? (
          <ul className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {partners.map((p) => {
              const inner = (
                <>
                  <div className="relative h-20 w-full">
                    <Image src={p.logo} alt={`${p.name} logo`} fill sizes="200px" className="object-contain" />
                  </div>
                  <p className="mt-3 font-semibold">{p.name}</p>
                  {p.description && <p className="mt-1 text-sm text-ink/70">{p.description}</p>}
                </>
              );
              return (
                <li key={p.name} className="rounded-2xl border border-ink/10 bg-paper p-5 text-center">
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="block">{inner}<span className="sr-only"> (opens in a new tab)</span></a>
                  ) : inner}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/70">Our partners and supporters will be recognised here.</p>
        )}
      </div>
    </section>
  );
}