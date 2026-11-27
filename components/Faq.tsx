export default function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.question} className="group border-b border-line">
          <summary className="flex items-start justify-between gap-6 py-6">
            <span className="text-lg font-semibold leading-snug">{f.question}</span>
            <span className="plus mt-1 text-2xl leading-none text-gold" aria-hidden>+</span>
          </summary>
          <p className="pb-7 -mt-1 text-muted max-w-[62ch]">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  };
}
