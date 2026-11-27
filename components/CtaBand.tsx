import Link from 'next/link';
import GenieMark from './GenieMark';
import Rich from './Rich';

export default function CtaBand({ title = 'Ready to build a business that *runs without you?*', text = 'Start with the AI Audit Session — a senior consultant, a review of your business and a written action plan.', href = '/consultation', cta = 'Book your AI audit' }: { title?: string; text?: string; href?: string; cta?: string }) {
  return (
    <section className="night on-dark relative overflow-hidden">
      <div className="absolute inset-0 night-glow" />
      <div className="absolute inset-x-0 top-0 goldline" />
      <div className="relative wrap py-20 lg:py-28 grid gap-10 lg:grid-cols-[auto_1fr] items-center">
        <div className="hidden lg:block relative" data-reveal="scale"><span className="absolute inset-0 rounded-full bg-blue/40 blur-2xl pulse-ring" /><GenieMark size={150} className="relative floaty drop-shadow-[0_20px_40px_rgba(3,159,255,.45)]" /></div>
        <div className="grid gap-8 lg:grid-cols-[1.4fr_auto] items-center">
          <div>
            <h2 className="h2 max-w-[18ch]" data-reveal><Rich text={title} /></h2>
            <p className="mt-5 text-white/70 max-w-[40em] text-lg">{text}</p>
          </div>
          <Link href={href} data-magnetic className="btn btn-gold">{cta}</Link>
        </div>
      </div>
    </section>
  );
}
