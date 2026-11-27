/** Headline whose words rise into place one by one; *emphasis* stays gold italic. */
export default function SplitTitle({ text, delay = 0.1 }: { text: string; delay?: number }) {
  let n = 0;
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, pi) => {
        const em = p.startsWith('*') && p.endsWith('*') && p.length > 2;
        const words = (em ? p.slice(1, -1) : p).split(/(\s+)/);
        const inner = words.map((w, wi) =>
          /^\s+$/.test(w) ? w : w ? (
            <span key={wi} className="split-w"><span style={{ animationDelay: `${delay + n++ * 0.07}s` }}>{w}</span></span>
          ) : null
        );
        return em ? <em key={pi}>{inner}</em> : <span key={pi}>{inner}</span>;
      })}
    </>
  );
}
