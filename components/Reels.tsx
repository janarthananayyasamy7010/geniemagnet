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
    <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-blue gap-3">
      <GenieMark size={22} light />
      Watch our reels on Instagram @{handle || 'genie_magnet'}
    </a>
  );
}
