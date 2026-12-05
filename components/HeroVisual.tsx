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
        <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-ice uppercase">
              Example layout
            </p>
            <p className="mt-3 text-xl font-semibold tracking-tight text-snow">
              Service, explained clearly.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate">
              What you do, where you work, and how to reach you. Built for a phone in a truck.
            </p>
            <div className="mt-4 flex gap-2">
              <span className="rounded-md bg-ice px-3 py-1.5 text-xs font-semibold text-night">
                Call
              </span>
              <span className="rounded-md border border-white/15 px-3 py-1.5 text-xs font-semibold text-snow">
                Request service
              </span>
            </div>
            <ul className="mt-5 space-y-2 text-sm text-slate">
              <li className="flex justify-between border-t border-white/10 pt-2">
                <span>Service area</span>
                <span className="text-snow">Named on the page</span>
              </li>
              <li className="flex justify-between border-t border-white/10 pt-2">
                <span>Hours</span>
                <span className="text-snow">Easy to find</span>
              </li>
              <li className="flex justify-between border-t border-white/10 pt-2">
                <span>Next step</span>
                <span className="text-snow">Call or form</span>
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-white/10 bg-night/60 p-3">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-slate uppercase">
              Connected
            </p>
            <ol className="mt-3 space-y-3">
              {["Website", "Google profile", "Inbox"].map((item, index) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-ice/40 text-xs font-semibold text-ice">
                    {index + 1}
                  </span>
                  <span className="text-sm text-snow">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
