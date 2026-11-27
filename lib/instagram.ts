import 'server-only';
import { getMetaConfig } from './metaConfig';

export type IgMedia = { id: string; permalink: string; type: string; src?: string; thumb?: string; caption: string; timestamp: string };

const V = process.env.META_GRAPH_VERSION || 'v23.0';
const FIELDS = 'id,media_type,media_product_type,media_url,thumbnail_url,permalink,caption,timestamp';

/**
 * Latest reels/videos from the connected Instagram Business account (@genie_magnet).
 * Uses the Meta connection made in Dashboard → Connect Instagram (or env vars). Cached for an hour.
 * If `username` differs from the connected account, Business Discovery is used to read that public business profile.
 */
export async function getInstagramReels(username?: string, limit = 9): Promise<IgMedia[]> {
  const c = await getMetaConfig().catch(() => null);
  const token = c?.token, ig = c?.igUserId;
  if (!token || !ig) return [];
  try {
    let items: any[] = [];
    const own = await fetch(`https://graph.facebook.com/${V}/${ig}?fields=username&access_token=${token}`, { next: { revalidate: 86400 } }).then((r) => r.json());
    if (!username || own.username?.toLowerCase() === username.toLowerCase()) {
      const r = await fetch(`https://graph.facebook.com/${V}/${ig}/media?fields=${FIELDS}&limit=30&access_token=${token}`, { next: { revalidate: 3600 } }).then((r) => r.json());
      items = r.data || [];
    } else {
      const f = `business_discovery.username(${encodeURIComponent(username)}){media.limit(30){${FIELDS.replace(',thumbnail_url', '')}}}`;
      const r = await fetch(`https://graph.facebook.com/${V}/${ig}?fields=${f}&access_token=${token}`, { next: { revalidate: 3600 } }).then((r) => r.json());
      items = r.business_discovery?.media?.data || [];
    }
    const mapped: IgMedia[] = items.map((m) => ({
      id: m.id,
      permalink: m.permalink,
      type: m.media_product_type === 'REELS' ? 'REEL' : m.media_type,
      src: m.media_type === 'VIDEO' ? m.media_url : undefined,
      thumb: m.thumbnail_url || (m.media_type !== 'VIDEO' ? m.media_url : undefined),
      caption: (m.caption || '').split('\n')[0].slice(0, 120),
      timestamp: m.timestamp,
    }));
    const reels = mapped.filter((m) => m.type === 'REEL' || m.type === 'VIDEO');
    return (reels.length >= 3 ? reels : mapped).slice(0, limit);
  } catch (e) {
    console.error('Instagram fetch failed', e);
    return [];
  }
}
