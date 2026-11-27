import GenieMark from './GenieMark';

/** Two oversized rows of words that slide in opposite directions as you scroll. */
export default function BigMarquee({ rows }: { rows: string[][] }) {
  return (
    <section aria-hidden className="relative overflow-hidden py-16 lg:py-24 select-none">
      {rows.map((row, ri) => (
        <div key={ri} className="relative whitespace-nowrap">
          <div data-scroll-x={ri % 2 ? '-0.35' : '0.35'} className="inline-flex items-center gap-10 lg:gap-14 will-change-transform" style={{ marginLeft: ri % 2 ? '-60%' : '-10%' }}>
            {[...row, ...row, ...row].map((w, i) => (
              <span key={i} className="inline-flex items-center gap-10 lg:gap-14">
                <span className={`display text-[clamp(3.5rem,10vw,9rem)] leading-none ${i % 2 ? 'outline-text' : (ri % 2 ? 'text-blue' : 'text-ink')}`}>{w}</span>
                <GenieMark size={64} className="opacity-90 shrink-0" />
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
