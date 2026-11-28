/**
 * Unique titles/descriptions/h1 per route — aligned to high-intent Marvel Rivals cheat SERPs.
 * Titles ~50–60 chars; descriptions ~140–155 chars.
 */

export interface PageSeoEntry {
  title: string;
  description: string;
  h1: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Marvel Rivals Hacks & Cheats 2026 | ESP Aimbot',
    description:
      'Marvel Rivals hacks and cheats: ESP, soft aim, HWID spoofer and UGC for Competitive and Convergence on Steam PC. NetEase-aware loader and buy guide.',
    h1: 'Marvel Rivals Hacks & Cheats',
  },
  '/products/marvel-rivals-hacks/': {
    title: 'Buy Marvel Rivals Cheats 2026 | Hacks Elite & Spoofer',
    description:
      'Buy Marvel Rivals cheats: Elite ESP, soft aim, HWID spoofer, UGC and Cloud DMA for Steam PC. Check NetEase patch status before checkout.',
    h1: 'Buy Marvel Rivals Hacks & Cheats',
  },
  '/products/marvel-rivals-hacks/elite/': {
    title: 'Buy Marvel Rivals Elite Hacks | Full ESP & Aimbot',
    description:
      'Buy Marvel Rivals Elite hacks: ESP, soft aim, skin unlock and priority patch updates for Competitive, Convergence and ranked play.',
    h1: 'Buy Marvel Rivals Elite Hacks',
  },
  '/products/marvel-rivals-hacks/hwid-spoofer/': {
    title: 'Marvel Rivals HWID Spoofer | Reset Hardware Ban',
    description:
      'Buy a Marvel Rivals HWID spoofer to rotate disk, MAC and GPU IDs after NetEase Anti-Cheat flags your hardware. Portal setup and Discord support included.',
    h1: 'Marvel Rivals HWID Spoofer — Reset Hardware Ban on PC',
  },
  '/products/marvel-rivals-hacks/ugc/': {
    title: 'Marvel Rivals UGC Tools | Account & Ban Recovery',
    description:
      'Buy Marvel Rivals UGC unban tools for Steam holds, bans and restrictions—document cases, track status and rebuild access with structured appeals.',
    h1: 'Marvel Rivals UGC Tools — Account & Ban Recovery',
  },
  '/products/marvel-rivals-hacks/utilities/': {
    title: 'Marvel Rivals Hacks Utilities | HWID Spoofer & UGC',
    description:
      'Buy Marvel Rivals hacks utilities—compare HWID Spoofer vs UGC recovery use cases, feature lists and product pages. Skin unlock ships with Elite.',
    h1: 'Marvel Rivals Hacks Utilities — HWID Spoofer & UGC',
  },
  '/blog/': {
    title: 'Marvel Rivals Hacks Guides | ESP Aimbot & Setup',
    description:
      'Read Marvel Rivals hacks buy guides—ESP, aimbot, FOV, HWID recovery after bans, and loader setup notes for Windows Steam.',
    h1: 'Marvel Rivals Hacks Guides',
  },
  '/forum/': {
    title: 'Marvel Rivals Hacks Forum | Setup & Patch Talk',
    description:
      'Buyer Q&A for Marvel Rivals on PC—ESP presets, loader issues, patch days, and picking a tier without drowning in jargon.',
    h1: 'Marvel Rivals Hacks Forum',
  },
  '/reviews/': {
    title: 'Marvel Rivals Hacks Reviews | Verified Ratings 2026',
    description:
      'Buyer reviews for Marvel Rivals Elite, HWID Spoofer and UGC—ratings and notes from customers after checkout on rivalshacks.net.',
    h1: 'Marvel Rivals Hacks Reviews',
  },
  '/faq/': {
    title: 'Marvel Rivals Hacks FAQ | Setup & Ban Risk Before Buy',
    description:
      'Marvel Rivals hacks FAQ before you buy: Windows, Steam setup, Elite modules, ban risk, checkout delivery and HWID resets.',
    h1: 'Marvel Rivals Hacks FAQ',
  },
  '/terms/': {
    title: 'Marvel Rivals Hacks Terms of Sale | License Refund Rules',
    description:
      'Legal terms for purchasing Marvel Rivals hacks licenses on rivalshacks.net—delivery, personal-use limits, refunds, ban risk and acceptable use.',
    h1: 'Marvel Rivals Hacks Terms of Sale',
  },
  '/about/': {
    title: 'About Marvel Rivals Hacks | Store and Support',
    description:
      'About Marvel Rivals Hacks: buy Marvel Rivals hacks for Competitive and Convergence—tiers, utilities, patch-day loader updates and Discord support.',
    h1: 'About Marvel Rivals Hacks — Store & Support',
  },
  '/support/': {
    title: 'Marvel Rivals Hacks Support | Loader & Checkout Help',
    description:
      'Marvel Rivals hacks Discord support for loader errors, HWID Spoofer setup and checkout help. Open a ticket with your order ID, issue type and screenshots.',
    h1: 'Marvel Rivals Hacks Support',
  },
  '/privacy/': {
    title: 'Marvel Rivals Hacks Privacy Policy | Cookies & Data',
    description:
      'Privacy policy for rivalshacks.net—cookies, analytics, Discord ticket data, checkout partners, retention and your rights when browsing or purchasing.',
    h1: 'Marvel Rivals Hacks Privacy Policy',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}

export function getPageH1(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h1;
}