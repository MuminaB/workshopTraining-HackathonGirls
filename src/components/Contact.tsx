import { site } from "@/config/site";
import { SectionHeading, wrap } from "./ui";

export default function Contact() {
  const socials = site.socials.filter((s) => s.url);
  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className={wrap}>
        <SectionHeading title="Contact" intro="Questions about the workshop? Get in touch." />
        <p className="mt-6 text-lg">
          Email:{" "}
          <a className="font-semibold text-sky underline underline-offset-4" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        </p>
        {socials.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full border-2 border-ink/20 px-5 py-2 font-semibold hover:border-ink">
                  {s.label}<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
