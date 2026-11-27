import 'server-only';
import { getMetaConfig, GRAPH } from './metaConfig';

// Publishing to Instagram & Facebook via the Meta Graph API.
async function post(path: string, params: Record<string, string>, token: string) {
  const r = await fetch(`${GRAPH}/${path}`, { method: 'POST', body: new URLSearchParams({ ...params, access_token: token }) });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(j.error?.message || `Graph API error ${r.status}`);
  return j;
}
const isVideo = (u: string) => /\.(mp4|mov|m4v|webm)(\?|$)/i.test(u);

export async function publishInstagram(caption: string, mediaUrl: string, format: string) {
  const c = await getMetaConfig();
  if (!c?.token || !c.igUserId) throw new Error('Instagram is not connected. Open Dashboard → Connect Instagram.');
  if (!mediaUrl) throw new Error('Instagram needs an image or video.');
  const video = isVideo(mediaUrl);
  const params: Record<string, string> = { caption };
  if (video) { params.media_type = format === 'Story' ? 'STORIES' : 'REELS'; params.video_url = mediaUrl; }
  else { params.image_url = mediaUrl; if (format === 'Story') params.media_type = 'STORIES'; }
  const created = await post(`${c.igUserId}/media`, params, c.token);
  if (video) {
    for (let i = 0; i < 20; i++) {
      await new Promise((r) => setTimeout(r, 3000));
      const s = await fetch(`${GRAPH}/${created.id}?fields=status_code&access_token=${c.token}`).then((r) => r.json());
      if (s.status_code === 'FINISHED') break;
      if (s.status_code === 'ERROR') throw new Error('Instagram could not process the video.');
    }
  }
  const p = await post(`${c.igUserId}/media_publish`, { creation_id: created.id }, c.token);
  return `Instagram post ${p.id}`;
}

export async function publishFacebook(caption: string, mediaUrl: string) {
  const c = await getMetaConfig();
  if (!c?.token || !c.pageId) throw new Error('Facebook is not connected. Open Dashboard → Connect Instagram.');
  if (!mediaUrl) return `Facebook post ${(await post(`${c.pageId}/feed`, { message: caption }, c.token)).id}`;
  if (isVideo(mediaUrl)) return `Facebook video ${(await post(`${c.pageId}/videos`, { file_url: mediaUrl, description: caption }, c.token)).id}`;
  return `Facebook photo ${(await post(`${c.pageId}/photos`, { url: mediaUrl, caption }, c.token)).id}`;
}

/** Publishes a social doc to every supported platform. Returns log lines. */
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
