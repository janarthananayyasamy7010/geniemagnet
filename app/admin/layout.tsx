import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Geniemagnet Dashboard', robots: { index: false, follow: false } };
export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <div className="admin min-h-screen bg-[#F3F5F8] text-ink">{children}</div>;
}
