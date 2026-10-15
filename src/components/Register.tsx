import { site, isLive } from "@/config/site";
import { FormButton, wrap } from "./ui";

export default function Register() {
  const live = isLive(site.links.participantRegistrationUrl);
  return (
    <section id="register" className="py-4 sm:py-8">
      <div className={wrap}>
        <div className="rounded-3xl bg-leaf px-6 py-12 text-white sm:px-12">
          <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">Ready to Explore AI for Web Development?</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90">
            The workshop is free. Girls and women who are interested can apply using the official registration form.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <FormButton url={site.links.participantRegistrationUrl} variant="light">Register for Free</FormButton>
            {!live && <p className="font-medium">Registration is not open yet. The official form link will appear here.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
