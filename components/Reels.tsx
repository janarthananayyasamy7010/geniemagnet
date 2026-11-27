import ReelGrid from './ReelGrid';
import InstagramEmbeds from './InstagramEmbed';
import GenieMark from './GenieMark';
import { getInstagramReels } from '@/lib/instagram';

/** Auto-fetched reels from Instagram; falls back to pinned links, then to a follow prompt. */
export default async function Reels({ handle, profileUrl, pinned }: { handle?: string; profileUrl?: string; pinned: string[] }) {
  const auto = await getInstagramReels(handle);
  if (auto.length) return <ReelGrid items={auto} />;
  if (pinned.length) return <InstagramEmbeds urls={pinned} />;
  const url = profileUrl || (handle ? `https://www.instagram.com/${handle}/` : '');
  if (!url) return null;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 rounded-[24px] border border-line bg-white p-6 lg:p-8 hover:border-gold transition-colors">
      <GenieMark size={56} />
      <span className="flex-1">
        <span className="block font-serif text-2xl">@{handle || 'genie.magnet'}</span>
        <span className="block text-muted text-[15px] mt-1">Watch our latest reels and client creatives on Instagram.</span>
      </span>
      <span className="btn btn-ink hidden sm:inline-flex">Open Instagram</span>
    </a>
  );
}
