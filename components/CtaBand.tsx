import Link from 'next/link';
import GenieMark from './GenieMark';

export default function CtaBand({ title = 'Find out where AI will pay back first in your business.', text = 'Start with the AI Audit Session — a senior consultant, a review of your business and a written action plan.' }: { title?: string; text?: string }) {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      <div className="absolute inset-x-0 top-0 goldline" />
      <GenieMark size={420} light className="absolute -right-16 -bottom-20 opacity-[0.05] pointer-events-none" />
      <div className="relative wrap py-20 lg:py-24 grid gap-8 lg:grid-cols-[1.4fr_auto] items-center">
        <div>
          <h2 className="h2 max-w-[20ch]">{title}</h2>
          <p className="mt-5 text-white/70 max-w-[40em]">{text}</p>
        </div>
        <Link href="/consultation" className="btn btn-gold">Apply for the session</Link>
      </div>
    </section>
  );
}
