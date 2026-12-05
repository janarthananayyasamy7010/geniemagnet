// Edge-safe rules for URLs left behind by the old WordPress site and by hackers.
// Google drops a URL from its index fastest when it answers "410 Gone", so these never redirect.

const SPAM_WORDS = [
  'casino', 'slot', 'slots', 'poker', 'betting', 'bet365', 'togel', 'judi', 'gacor', 'jackpot', 'lottery', 'satta', 'matka',
  'viagra', 'cialis', 'levitra', 'pharmacy', 'pharma', 'pills', 'tramadol', 'xanax', 'cbd', 'steroid', 'kamagra',
  'porn', 'sex', 'xxx', 'escort', 'escorts', 'adult', 'dating', 'hookup', 'nude', 'onlyfans', 'call-girl', 'callgirl',
  'loan', 'loans', 'payday', 'forex', 'bitcoin', 'crypto', 'airdrop', 'nft',
  'replica', 'cheap-jersey', 'jerseys', 'louis-vuitton', 'rolex', 'nike-outlet', 'ugg', 'canada-goose',
  'essay', 'term-paper', 'homework-help', 'buy-followers', 'followers-cheap', 'hack-apk', 'mod-apk', 'apk', 'crack', 'keygen',
  'free-download', 'watch-online', 'putlocker', 'torrent',
];
const SPAM_RE = new RegExp(`(^|[^a-z])(${SPAM_WORDS.map((w) => w.replace(/-/g, '[-_]?')).join('|')})([^a-z]|$)`, 'i');

// Scripts used by "Japanese / Chinese keyword hacks" and similar. Tamil (U+0B80–0BFF) is allowed.
const FOREIGN_SCRIPT = /[぀-ヿ㐀-䶿一-鿿가-힯Ѐ-ӿ฀-๿؀-ۿ]/;

const WP_PATH = /^\/(wp-(admin|content|includes|json|login|signup|cron|config|trackback|comments-post)|xmlrpc|feed\/|comments\/feed|trackback|author\/|category\/|tag\/|page\/\d|product-category\/|product-tag\/|shop\/|cart\/|checkout\/|my-account\/|\d{4}\/\d{2}\/)/i;
const SCRIPT_EXT = /\.(php\d?|aspx?|jsp|cgi|pl|env|git|sql|bak|zip|rar|tar|gz|ini|log|sh)(\/|$)/i;
const WP_QUERY = ['p', 'page_id', 'attachment_id', 'cat', 'tag', 'author', 'm', 's', 'feed', 'post_type', 'paged', 'amp'];

export type LegacyVerdict = { gone: boolean; reason?: string };

export function checkLegacy(pathname: string, search: URLSearchParams): LegacyVerdict {
  let path = pathname;
  try { path = decodeURIComponent(pathname); } catch { /* keep raw */ }
  const lower = path.toLowerCase();
  if (FOREIGN_SCRIPT.test(path)) return { gone: true, reason: 'foreign-script spam' };
  if (SCRIPT_EXT.test(lower)) return { gone: true, reason: 'script or backup file' };
  if (WP_PATH.test(lower)) return { gone: true, reason: 'old WordPress path' };
  if (SPAM_RE.test(lower.replace(/\//g, ' '))) return { gone: true, reason: 'spam keyword' };
  if (lower.length > 140 || lower.split(/[-_]/).length > 16) return { gone: true, reason: 'spam-style URL' };
  if (pathname === '/' && WP_QUERY.some((k) => search.has(k))) return { gone: true, reason: 'old WordPress query' };
  for (const v of search.values()) if (SPAM_RE.test(v.toLowerCase()) || FOREIGN_SCRIPT.test(v)) return { gone: true, reason: 'spam query' };
  return { gone: false };
}

export const GONE_HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page removed | Geniemagnet</title><style>body{font-family:system-ui,sans-serif;background:#070b1f;color:#fff;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;padding:24px}a{color:#071b2e;background:#c9a24b;padding:14px 24px;border-radius:999px;text-decoration:none;font-weight:700;display:inline-block;margin-top:24px}p{color:#ffffffb3;max-width:34em}</style></head><body><main><img src="/mark.png" alt="" width="88" height="88"><h1>This page has been permanently removed.</h1><p>It belonged to an older version of this website and no longer exists.</p><a href="/">Go to Geniemagnet</a></main></body></html>`;
