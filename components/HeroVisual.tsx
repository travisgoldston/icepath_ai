const PAGES = ["Home", "Services", "Service area", "About", "Contact"];

export default function HeroVisual() {
  return (
    <div className="relative" aria-hidden="true">
      <div className="rounded-2xl border border-white/10 bg-panel p-3 shadow-card sm:p-4">
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/10" />
          <span className="ml-2 text-xs text-slate">yourbusiness.com</span>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-ice uppercase">
            Example · five pages
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate">
            {PAGES.map((page) => (
              <li key={page}>{page}</li>
            ))}
          </ul>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="text-xl font-semibold tracking-tight text-snow">
                Heating and cooling for homes in Salt Lake.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                Repair, replacement, and maintenance. Serving Salt Lake and Utah County.
              </p>
              <p className="mt-4 text-sm font-semibold text-snow">(801) 555-0142</p>
              <p className="mt-3 text-xs text-slate">Service area · Salt Lake and Utah County</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-night/60 p-3">
              <p className="text-xs font-semibold text-snow">Request service</p>
              <div className="mt-3 space-y-2">
                <div className="rounded-md border border-white/10 px-2.5 py-2 text-xs text-slate">Name</div>
                <div className="rounded-md border border-white/10 px-2.5 py-2 text-xs text-slate">Phone</div>
                <div className="rounded-md bg-ice px-2.5 py-2 text-center text-xs font-semibold text-night">
                  Send
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
