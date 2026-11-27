/** Renders *emphasis* inside headlines as italic serif accent words (editable from the dashboard). */
export default function Rich({ text }: { text?: string }) {
  if (!text) return null;
  const parts = text.split(/(\*[^*]+\*)/g);
  return <>{parts.map((p, i) => (p.startsWith('*') && p.endsWith('*') && p.length > 2 ? <em key={i}>{p.slice(1, -1)}</em> : <span key={i}>{p}</span>))}</>;
}
export const plain = (t?: string) => (t || '').replace(/\*/g, '');
