/**
 * Cloudflare Worker: 301 www/http (+ alternate hosts) → https://rivalshacks.net, then static assets.
 * Requires assets.run_worker_first = true so this runs before index.html is served.
 */
export interface Env {
  ASSETS: Fetcher;
}

const CANONICAL_HOST = 'rivalshacks.net';
const LEGACY_HOSTS = new Set([
  'robrun-cheats.com',
  'www.robrun-cheats.com',
  'robrun-hacks.net',
  'www.robrun-hacks.net',
  'buyrobruncheats.org',
  'www.buyrobruncheats.org',
]);

function needsHostRedirect(request: Request, url: URL): boolean {
  const host = url.hostname.toLowerCase();
  if (LEGACY_HOSTS.has(host)) return true;
  if (host !== CANONICAL_HOST && host !== `www.${CANONICAL_HOST}`) return false;

  const forwarded = (request.headers.get('x-forwarded-proto') ?? '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  const proto = forwarded || url.protocol.replace(':', '');
  return host.startsWith('www.') || proto === 'http';
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (needsHostRedirect(request, url)) {
      url.protocol = 'https:';
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};