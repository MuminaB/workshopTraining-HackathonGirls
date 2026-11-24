import Image from "next/image";
import type { Organiser } from "@/config/site";
import { SectionHeading, wrap } from "./ui";

const initials = (name: string) =>
  name.split(" ").filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

const isLink = (url?: string): url is string => !!url && /^https:\/\//.test(url.trim());

export default function PeopleGrid({ id, title, people }: { id: string; title: string; people: Organiser[] }) {
  if (people.length === 0) return null;
  return (
    <section id={id} className="py-16 sm:py-24">
      <div className={wrap}>
        <SectionHeading title={title} />
        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {people.map((o) => {
            const photo = (
              <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-full bg-ink/10 sm:h-40 sm:w-40">
                {o.photo ? (
                  <Image src={o.photo} alt="" fill sizes="160px" className="object-cover" />
                ) : (
                  <span aria-hidden className="grid h-full w-full place-items-center font-display text-3xl font-bold text-ink/60">
                    {initials(o.name)}
                  </span>
                )}
              </div>
            );
            return (
              <li key={o.name} className="text-center">
                {isLink(o.link) ? (
                  <>
                    <a href={o.link} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="block">
                      {photo}
                    </a>
                    <p className="mt-4 text-lg font-semibold">
                      <a href={o.link} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-sky hover:underline">
                        {o.name}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </p>
                  </>
                ) : (
                  <>
                    {photo}
                    <p className="mt-4 text-lg font-semibold">{o.name}</p>
                  </>
                )}
                {o.role && <p className="text-sm text-ink/70">{o.role}</p>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}