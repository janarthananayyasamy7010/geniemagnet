import 'server-only';
import { getDoc, saveDoc, deleteDoc } from './store';

export type MetaConfig = { token: string; igUserId?: string; pageId?: string; igUsername?: string; pageName?: string; connectedAt?: string; source: 'env' | 'dashboard' };
export const GRAPH = `https://graph.facebook.com/${process.env.META_GRAPH_VERSION || 'v23.0'}`;

/** Meta credentials: environment variables win; otherwise the connection made from the dashboard. */
export async function getMetaConfig(): Promise<MetaConfig | null> {
  if (process.env.META_ACCESS_TOKEN) {
    return { token: process.env.META_ACCESS_TOKEN, igUserId: process.env.META_IG_USER_ID, pageId: process.env.META_FB_PAGE_ID, source: 'env' };
  }
  const d = await getDoc('system', 'meta').catch(() => null);
  if (!d?.data?.token) return null;
  return { ...d.data, source: 'dashboard' } as MetaConfig;
}

export async function metaStatus() {
  const c = await getMetaConfig();
  return { instagram: Boolean(c?.token && c.igUserId), facebook: Boolean(c?.token && c.pageId), igUsername: c?.igUsername, pageName: c?.pageName, source: c?.source, connectedAt: c?.connectedAt };
}

async function g(path: string) {
  const r = await fetch(`${GRAPH}/${path}`, { cache: 'no-store' }).catch(() => { throw new Error('Could not reach Meta. Check your internet connection and try again.'); });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(j.error?.message || `Meta error ${r.status}`);
  return j;
}

/** Turns any user/page token into a stored connection: finds the Facebook Page linked to the Instagram account. */
export async function connectWithToken(userOrPageToken: string, preferUsername?: string) {
  let token = userOrPageToken.trim();
  const id = process.env.META_APP_ID, secret = process.env.META_APP_SECRET;
  if (id && secret) {
    // upgrade to a long-lived token when possible (ignored if it already is one)
    const ll = await g(`oauth/access_token?grant_type=fb_exchange_token&client_id=${id}&client_secret=${secret}&fb_exchange_token=${encodeURIComponent(token)}`).catch(() => null);
    if (ll?.access_token) token = ll.access_token;
  }
  let pages: any[] = [];
  try {
    pages = (await g(`me/accounts?fields=id,name,access_token,instagram_business_account{id,username}&limit=100&access_token=${token}`)).data || [];
  } catch {
    // maybe it is already a Page token
    const me = await g(`me?fields=id,name,instagram_business_account{id,username}&access_token=${token}`);
    pages = [{ ...me, access_token: token }];
  }
  const withIg = pages.filter((p) => p.instagram_business_account);
  if (!withIg.length) throw new Error('No Instagram Business account was found on your Facebook Pages. In Instagram, switch to a Professional account and link it to your Facebook Page, then try again.');
  const want = (preferUsername || '').replace('@', '').toLowerCase();
  const page = withIg.find((p) => p.instagram_business_account.username?.toLowerCase() === want) || withIg[0];
  const data = {
    token: page.access_token,
    pageId: page.id,
    pageName: page.name,
    igUserId: page.instagram_business_account.id,
    igUsername: page.instagram_business_account.username,
    connectedAt: new Date().toISOString(),
  };
  const existing = await getDoc('system', 'meta').catch(() => null);
  await saveDoc({ id: existing?.id, collection: 'system', slug: 'meta', data, status: 'published' });
  return { igUsername: data.igUsername, pageName: data.pageName };
}

export async function disconnectMeta() {
  const d = await getDoc('system', 'meta').catch(() => null);
  if (d) await deleteDoc(d.id);
}
