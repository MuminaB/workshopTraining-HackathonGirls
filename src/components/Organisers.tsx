import Image from "next/image";
import { site } from "@/config/site";
import SocialIcon from "./SocialIcon";
import { SectionHeading, wrap } from "./ui";

const initials = (name: string) =>
  name.split(" ").filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

export default function Organisers() {
  const { organisers } = site;
  if (organisers.length === 0) return null;
  return (
    <section id="team" className="py-16 sm:py-24">
      <div className={wrap}>
        <SectionHeading title="Meet the Organising Team" />
        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {organisers.map((o) => (
            <li key={o.name} className="text-center">
              <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-full bg-ink/10 sm:h-40 sm:w-40">
                {o.photo ? (
                  <Image src={o.photo} alt={o.name} fill sizes="160px" className="object-cover" />
                ) : (
                  <span aria-hidden className="grid h-full w-full place-items-center font-display text-3xl font-bold text-ink/60">
                    {initials(o.name)}
                  </span>
                )}
              </div>
              <p className="mt-4 text-lg font-semibold">{o.name}</p>
              {o.role && <p className="text-sm text-ink/70">{o.role}</p>}
              {o.linkedin && (
                <a
                  href={o.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${o.name} on LinkedIn (opens in a new tab)`}
                  className="mt-3 inline-grid h-10 w-10 place-items-center rounded-full border-2 border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white"
                >
                  <SocialIcon label="linkedin" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
 