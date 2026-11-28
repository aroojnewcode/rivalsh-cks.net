import fs from 'node:fs';

const postsPath = 'src/data/blog/posts.ts';
const enPath = 'src/i18n/en.ts';
let text = fs.readFileSync(postsPath, 'utf8');
let en = fs.readFileSync(enPath, 'utf8');

const updates = [
  {
    slug: 'cheat-codes',
    title: 'Buy Marvel Rivals Hacks vs Console Codes — What Works Online',
    seoTitle: 'Buy Marvel Rivals Hacks vs Console Codes | Online Guide',
  },
  {
    slug: 'console-tips',
    title: 'Marvel Rivals Hacks Setup Tips — From Practice to Live PvP',
    seoTitle: 'Marvel Rivals Hacks Setup Tips | Practice to Live PvP',
  },
  {
    slug: 'use-codes',
    title: 'How to Buy & Activate Marvel Rivals Hacks After Checkout',
    seoTitle: 'How to Buy & Activate Marvel Rivals Hacks | Setup',
  },
  {
    slug: 'features',
    title: 'Marvel Rivals Hacks Features — ESP Soft Aim & Utilities',
    seoTitle: 'Marvel Rivals Hacks Features | ESP Soft Aim',
  },
  {
    slug: 'console-cmds',
    title: 'Marvel Rivals Private Loader vs Offline Trainers — Buy the Right Tool',
    seoTitle: 'Marvel Rivals Private Loader vs Offline Trainers',
  },
  {
    slug: 'lite-vs-pro',
    title: 'Buy Marvel Rivals Lite vs Pro Cheats — Which Tier?',
    seoTitle: 'Buy Marvel Rivals Lite vs Pro Cheats | Tier Guide',
  },
  {
    slug: 'elite',
    title: 'Buy Marvel Rivals Elite Cheats — Full Competitive Suite',
    seoTitle: 'Buy Marvel Rivals Elite Cheats | Undetected ranked Suite',
  },
  {
    slug: 'aimbot',
    title: 'Buy Marvel Rivals Soft Aim & Aim Assist — Undetected Pro Tools',
    seoTitle: 'Buy Marvel Rivals Soft Aim & Aim Assist | Pro Tier',
  },
  {
    slug: 'esp',
    title: 'Buy Marvel Rivals ESP & Radar Cheats — Undetected Lite Setup',
    seoTitle: 'Buy Marvel Rivals ESP & Radar Cheats | Lite Setup',
  },
  {
    slug: 'fov',
    title: 'Buy Marvel Rivals FOV Camera Cheats with ESP Awareness',
    seoTitle: 'Buy Marvel Rivals FOV Camera Cheats | ESP Awareness',
  },
  {
    slug: 'skins',
    title: 'Buy Marvel Rivals Unlock All — Skin & Cosmetic Preview Utility',
    seoTitle: 'Buy Marvel Rivals Unlock All | Kit Skin Preview',
  },
  {
    slug: 'patch-day',
    title: 'Marvel Rivals Patch Day Checklist Before You Buy Hacks',
    seoTitle: 'Marvel Rivals Patch Day Checklist | Before You Buy',
  },
  {
    slug: 'hwid',
    title: 'Buy Marvel Rivals HWID Spoofer After an Game Ban — Reset Guide',
    seoTitle: 'Buy Marvel Rivals HWID Spoofer After Ban | Reset Guide',
  },
  {
    slug: 'buy-guide',
    title: 'How to Buy Marvel Rivals Hacks in 2026 — Lite Pro Elite',
    seoTitle: 'How to Buy Marvel Rivals Hacks 2026',
  },
  {
    slug: 'bones',
    title: 'Buy Marvel Rivals Soft Aim Profiles — Target Select & Weapon loadouts',
    seoTitle: 'Buy Marvel Rivals Soft Aim Profiles | Target Select',
  },
  {
    slug: 'valve-error',
    title: 'NetEase Anti-Cheat Errors vs Buying Marvel Rivals UGC or HWID Help',
    seoTitle: 'NetEase Anti-Cheat Errors | Marvel Rivals UGC & HWID Help',
  },
  {
    slug: 'external',
    title: 'Buy External Marvel Rivals Hacks — External Loader Delivery',
    seoTitle: 'Buy External Marvel Rivals Hacks | Undetected Loader',
  },
  {
    slug: 'stream-proof',
    title: 'Buy Stream-Proof Marvel Rivals Hacks for Creators — OBS Safe Overlay',
    seoTitle: 'Buy Stream-Proof Marvel Rivals Hacks | OBS Safe',
  },
];

for (const u of updates) {
  const titleBeforeSlug = new RegExp(
    `(title:\\s*")([^"]*)("\\s*,\\s*\\n\\s*slug:\\s*"${u.slug}")`,
  );
  const seoAfterSlug = new RegExp(
    `(slug:\\s*"${u.slug}"\\s*,\\s*\\n\\s*seoTitle:\\s*")([^"]*)(")`,
  );
  const titleBeforeSlugSingle = new RegExp(
    `(title:\\s*')([^']*)('\\s*,\\s*\\n\\s*slug:\\s*'${u.slug}')`,
  );

  if (titleBeforeSlug.test(text)) {
    text = text.replace(titleBeforeSlug, `$1${u.title}$3`);
  } else {
    console.warn('title miss posts', u.slug);
  }

  if (seoAfterSlug.test(text)) {
    text = text.replace(seoAfterSlug, `$1${u.seoTitle}$3`);
  } else {
    console.warn('seo miss posts', u.slug);
  }

  // Sync en.ts blog card titles when slug matches
  if (titleBeforeSlugSingle.test(en)) {
    en = en.replace(titleBeforeSlugSingle, `$1${u.title}$3`);
  }
}

fs.writeFileSync(postsPath, text);
fs.writeFileSync(enPath, en);
console.log('Updated blog H1s in posts.ts and synced en.ts card titles where matched.');
