export default function EngineLoop({ steps }: { steps: string[] }) {
  const n = steps.length || 1;
  const R = 150;
  return (
    <div className="relative mx-auto w-full max-w-[460px] aspect-square">
      <svg viewBox="-230 -230 460 460" className="absolute inset-0 w-full h-full" aria-hidden>
        <defs>
          <linearGradient id="gl" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="var(--gold)" stopOpacity=".9" />
            <stop offset="1" stopColor="var(--gold)" stopOpacity=".15" />
          </linearGradient>
        </defs>
        <circle r={R} fill="none" stroke="rgba(255,255,255,.14)" />
        <circle r={R} fill="none" stroke="url(#gl)" strokeWidth="1.5" strokeDasharray="2 10" strokeLinecap="round" />
        <circle r={R - 46} fill="none" stroke="rgba(255,255,255,.06)" />
        <g data-spin="0.06" style={{ transformOrigin: "50% 50%", transformBox: "view-box" }}>
        <g className="orbit">
          <circle cx={0} cy={-R} r="6" fill="var(--gold)" />
          <circle cx={0} cy={-R} r="14" fill="var(--gold)" opacity=".18" />
        </g>
        </g>
        {steps.map((_, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          return <circle key={i} cx={Math.cos(a) * R} cy={Math.sin(a) * R} r="4" fill="var(--blue)" />;
        })}
      </svg>
      <ol className="absolute inset-0">
        {steps.map((st, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + (Math.cos(a) * 205) / 4.6;
          const y = 50 + (Math.sin(a) * 205) / 4.6;
          return (
            <li key={st} className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `${x}%`, top: `${y}%` }}>
              <span className="block font-serif text-xl lg:text-2xl">{st}</span>
              <span className="block text-[11px] text-white/45 mt-0.5">step {i + 1}</span>
            </li>
          );
        })}
      </ol>
      <div className="absolute inset-0 grid place-items-center text-center pointer-events-none">
        <div className="grid justify-items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mark.png" alt="" className="w-14 opacity-90" />
          <p className="text-sm text-white/55 max-w-[11em] leading-snug">Every cycle makes the next creative sharper</p>
        </div>
      </div>
    </div>
  );
}
