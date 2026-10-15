import { site, isLive } from "@/config/site";
import { FormButton, wrap } from "./ui";

export default function Coaches() {
  const live = isLive(site.links.coachApplicationUrl);
  return (
    <section id="coaches" className="py-16 sm:py-24">
      <div className={`${wrap} grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]`}>
        <div>
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">Have Skills to Share? Become a Coach.</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/80">
            Help girls and women explore web development with AI. Coaches can support participants as they experiment with AI tools, understand generated code, work through errors, and develop their own simple websites.
          </p>
        </div>
        <div>
          <FormButton url={site.links.coachApplicationUrl} variant="outline-dark">Apply to Be a Coach</FormButton>
          {!live && <p className="mt-3 text-sm text-ink/70">Coach applications are not open yet. The form link will appear here.</p>}
        </div>
      </div>
    </section>
  );
}
