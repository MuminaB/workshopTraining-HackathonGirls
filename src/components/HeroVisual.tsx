// Original decorative visual: a prompt turning into a page, with one error to spot.
export default function HeroVisual() {
  const d = (s: number) => ({ animationDelay: `${s}s` });
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md">
      <div className="rounded-2xl border border-white/15 bg-white/5 p-4 shadow-2xl">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-brand" /><span className="h-2.5 w-2.5 rounded-full bg-sun" /><span className="h-2.5 w-2.5 rounded-full bg-leaf" />
        </div>
        <div className="rounded-lg bg-white p-3 text-sm text-ink">
          <span className="font-semibold text-sky">Prompt:</span> Make a homepage for my school coding club<span className="caret ml-0.5">|</span>
        </div>
        <div className="mt-3 rounded-lg bg-paper p-4">
          <div className="build flex items-center justify-between" style={d(0.3)}>
            <span className="h-3 w-16 rounded bg-ink/80" />
            <span className="flex gap-2"><span className="h-2 w-8 rounded bg-ink/25" /><span className="h-2 w-8 rounded bg-ink/25" /></span>
          </div>
          <div className="build mt-5 h-5 w-3/4 rounded bg-ink" style={d(0.8)} />
          <div className="build mt-2 h-3 w-full rounded bg-ink/20" style={d(1.2)} />
          <div className="build relative mt-2 h-3 w-2/3 rounded bg-brand/40 ring-2 ring-brand" style={d(1.6)} />
          <div className="build mt-4 h-8 w-28 rounded-full bg-brand" style={d(2.0)} />
          <div className="build mt-5 grid grid-cols-3 gap-2" style={d(2.4)}>
            <span className="h-12 rounded bg-sky/80" /><span className="h-12 rounded bg-leaf/80" /><span className="h-12 rounded bg-sun" />
          </div>
        </div>
      </div>
      <div className="build absolute -right-2 top-[11.5rem] rounded-lg bg-sun px-3 py-1.5 text-xs font-bold text-ink shadow-lg sm:-right-6" style={d(3)}>
        Spot the error, fix it
      </div>
    </div>
  );
}
