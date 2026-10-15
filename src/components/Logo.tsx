import { site } from "@/config/site";

export default function Logo() {
  if (site.logoSrc) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={site.logoSrc}
        alt={site.name}
        className="h-10 w-auto rounded-lg bg-white px-3 py-1.5"
      />
    );
  }
  // Temporary text logo. Replace by setting logoSrc in src/config/site.ts.
  return (
    <span className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight text-white">
      <span aria-hidden className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-sm">{"</>"}</span>
      <span>
        Hackathon<span className="text-sun">Girls</span>
      </span>
    </span>
  );
}