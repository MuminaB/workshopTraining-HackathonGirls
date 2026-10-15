import { site, isLive } from "@/config/site";
import Logo from "./Logo";
import SocialIcon from "./SocialIcon";
import { wrap } from "./ui";

export default function Footer() {
  const { participantRegistrationUrl: reg, coachApplicationUrl: coach } = site.links;
  const formLink = (url: string, fallback: string, label: string) =>
    isLive(url) ? (
      <a href={url} target="_blank" rel="noopener noreferrer" className="hover:text-white">{label}<span className="sr-only"> (opens in a new tab)</span></a>
    ) : (
      <a href={fallback} className="hover:text-white">{label}</a>
    );
  const socials = site.socials.filter((s) => s.url);
  return (
    <footer className="bg-ink text-white/75">
      <div className={`${wrap} flex flex-col gap-10 py-12 md:flex-row md:items-start md:justify-between`}>
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{site.event.title}: a practical introduction to AI-assisted web development for girls and women in The Gambia.</p>
        </div>
  
        <div className="text-sm md:text-right">
          <p>{site.contact.email}</p>
          {socials.length > 0 && (
            <ul className="mt-4 flex gap-3 md:justify-end">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white hover:bg-white hover:text-ink">
                    <SocialIcon label={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  );
}