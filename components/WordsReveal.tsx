/** Large statement whose words light up as the reader scrolls through it. */
export default function WordsReveal({ text, className = '' }: { text: string; className?: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <p data-words className={className}>
      {parts.map((p, pi) => {
        const em = p.startsWith('*') && p.endsWith('*') && p.length > 2;
        const ws = (em ? p.slice(1, -1) : p).split(/\s+/).filter(Boolean);
        const spans = ws.map((w, i) => <span key={i} className={`w ${em ? 'w-em' : ''}`}>{w} </span>);
        return <span key={pi}>{spans}</span>;
      })}
    </p>
  );
}
