import 'server-only';
// Publishing to Instagram & Facebook via the Meta Graph API.
const V = process.env.META_GRAPH_VERSION || 'v23.0';
const TOKEN = process.env.META_ACCESS_TOKEN;
const IG = process.env.META_IG_USER_ID;
const PAGE = process.env.META_FB_PAGE_ID;
const G = `https://graph.facebook.com/${V}`;

export const metaConfigured = { instagram: Boolean(TOKEN && IG), facebook: Boolean(TOKEN && PAGE) };

async function post(path: string, params: Record<string, string>) {
  const r = await fetch(`${G}/${path}`, { method: 'POST', body: new URLSearchParams({ ...params, access_token: TOKEN! }) });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(j.error?.message || `Graph API error ${r.status}`);
  return j;
}
const isVideo = (u: string) => /\.(mp4|mov|m4v|webm)(\?|$)/i.test(u);

export async function publishInstagram(caption: string, mediaUrl: string, format: string) {
  if (!metaConfigured.instagram) throw new Error('Instagram is not connected. Add META_ACCESS_TOKEN and META_IG_USER_ID.');
  if (!mediaUrl) throw new Error('Instagram needs an image or video URL.');
  const video = isVideo(mediaUrl);
  const params: Record<string, string> = { caption };
  if (video) { params.media_type = format === 'Story' ? 'STORIES' : 'REELS'; params.video_url = mediaUrl; }
  else { params.image_url = mediaUrl; if (format === 'Story') params.media_type = 'STORIES'; }
  const c = await post(`${IG}/media`, params);
  if (video) {
    for (let i = 0; i < 20; i++) {
      await new Promise((r) => setTimeout(r, 3000));
      const s = await fetch(`${G}/${c.id}?fields=status_code&access_token=${TOKEN}`).then((r) => r.json());
      if (s.status_code === 'FINISHED') break;
      if (s.status_code === 'ERROR') throw new Error('Instagram could not process the video.');
    }
  }
  const p = await post(`${IG}/media_publish`, { creation_id: c.id });
  return `Instagram post ${p.id}`;
}

export async function publishFacebook(caption: string, mediaUrl: string) {
  if (!metaConfigured.facebook) throw new Error('Facebook is not connected. Add META_ACCESS_TOKEN and META_FB_PAGE_ID.');
  if (!mediaUrl) return `Facebook post ${(await post(`${PAGE}/feed`, { message: caption })).id}`;
  if (isVideo(mediaUrl)) return `Facebook video ${(await post(`${PAGE}/videos`, { file_url: mediaUrl, description: caption })).id}`;
  return `Facebook photo ${(await post(`${PAGE}/photos`, { url: mediaUrl, caption })).id}`;
}

/** Publishes a social doc to every supported platform. Returns log lines; throws only if nothing succeeded. */
export async function publishSocial(data: any) {
  const caption = [data.caption, data.hashtags].filter(Boolean).join('\n\n');
  const log: string[] = [];
  let ok = 0;
  for (const p of data.platforms || []) {
    try {
      if (p === 'Instagram') { log.push(await publishInstagram(caption, data.mediaUrl, data.format)); ok++; }
      else if (p === 'Facebook') { log.push(await publishFacebook(caption, data.mediaUrl)); ok++; }
      else log.push(`${p}: post manually (copy the caption from the dashboard)`);
    } catch (e: any) {
      log.push(`${p} failed: ${e.message}`);
    }
  }
  return { ok, log: log.map((l) => `${new Date().toISOString().slice(0, 16).replace('T', ' ')} ${l}`) };
}
