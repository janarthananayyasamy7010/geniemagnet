import Link from 'next/link';
export default function NotFound() {
  return (
    <main className="min-h-[80vh] grid place-items-center text-center px-6">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mark.png" alt="" className="w-24 mx-auto mb-6" />
        <p className="font-serif text-7xl text-gold">404</p>
        <h1 className="h2 mt-4">Even the genie could not find this page.</h1>
        <div className="mt-8 flex gap-3 justify-center flex-wrap"><Link href="/" className="btn btn-ink">Go to the homepage</Link><Link href="/blog" className="btn btn-line">Read insights</Link></div>
      </div>
    </main>
  );
}
