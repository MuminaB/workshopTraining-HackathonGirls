import { isLive } from "@/config/site";

type Variant = "primary" | "outline-dark" | "outline-light" | "light";

const base =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-base font-semibold transition-colors";
const styles: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-[#b32a1c]",
  "outline-dark": "border-2 border-ink text-ink hover:bg-ink hover:text-white",
  "outline-light": "border-2 border-white/70 text-white hover:bg-white/10",
  light: "bg-white text-ink hover:bg-sun",
};

/**
 * Opens a Google Form in a new tab once the URL is real.
 * Until then: with fallbackHref it scrolls to that section; without it, it shows a disabled button.
 */
export function FormButton({
  url, children, variant = "primary", fallbackHref, className = "",
}: { url: string; children: React.ReactNode; variant?: Variant; fallbackHref?: string; className?: string }) {
  const cls = `${base} ${styles[variant]} ${className}`;
  if (isLive(url)) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (fallbackHref) return <a href={fallbackHref} className={cls}>{children}</a>;
  return (
    <button type="button" disabled aria-disabled="true" className={`${cls} cursor-not-allowed opacity-60`}>
      {children}
    </button>
  );
}

export function SectionHeading({ title, intro, light = false }: { title: string; intro?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
      {intro && <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/80" : "text-ink/75"}`}>{intro}</p>}
    </div>
  );
}

export const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";
