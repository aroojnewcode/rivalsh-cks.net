import fs from 'node:fs';

const map = {
  'cheat-codes': 'Buy Marvel Rivals Hacks vs Console Codes — What Works Online',
  'console-tips': 'Marvel Rivals Hacks Setup Tips — From Practice to Live PvP',
  'use-codes': 'How to Buy & Activate Marvel Rivals Hacks After Checkout',
  features: 'Marvel Rivals Hacks Features — ESP Soft Aim & Utilities',
  'console-cmds': 'Marvel Rivals Private Loader vs Offline Trainers — Buy the Right Tool',
  'lite-vs-pro': 'Buy Marvel Rivals Lite vs Pro Cheats — Which Tier?',
  elite: 'Buy Marvel Rivals Elite Cheats — Full Competitive Suite',
  aimbot: 'Buy Marvel Rivals Soft Aim & Aim Assist — Undetected Pro Tools',
  esp: 'Buy Marvel Rivals ESP & Radar Cheats — Undetected Lite Setup',
  fov: 'Buy Marvel Rivals FOV Camera Cheats with ESP Awareness',
  skins: 'Buy Marvel Rivals Unlock All — Skin & Cosmetic Preview Utility',
  'patch-day': 'Marvel Rivals Patch Day Checklist Before You Buy Hacks',
  hwid: 'Buy Marvel Rivals HWID Spoofer After an Game Ban — Reset Guide',
  'buy-guide': 'How to Buy Marvel Rivals Hacks in 2026 — Lite Pro Elite',
  bones: 'Buy Marvel Rivals Soft Aim Profiles — Target Select & Weapon loadouts',
  'valve-error': 'NetEase Anti-Cheat Errors vs Buying Marvel Rivals UGC or HWID Help',
  external: 'Buy External Marvel Rivals Hacks — External Loader Delivery',
  'stream-proof': 'Buy Stream-Proof Marvel Rivals Hacks for Creators — OBS Safe Overlay',
};

const seoMap = {
  'cheat-codes': 'Buy Marvel Rivals Hacks vs Console Codes | Online Guide',
  'console-tips': 'Marvel Rivals Hacks Setup Tips | Practice to Live PvP',
  'use-codes': 'How to Buy & Activate Marvel Rivals Hacks | Setup',
  features: 'Marvel Rivals Hacks Features | ESP Soft Aim',
  'console-cmds': 'Marvel Rivals Private Loader vs Offline Trainers',
  'lite-vs-pro': 'Buy Marvel Rivals Lite vs Pro Cheats | Tier Guide',
  elite: 'Buy Marvel Rivals Elite Cheats | Undetected ranked Suite',
  aimbot: 'Buy Marvel Rivals Soft Aim & Aim Assist | Pro Tier',
  esp: 'Buy Marvel Rivals ESP & Radar Cheats | Lite Setup',
  fov: 'Buy Marvel Rivals FOV Camera Cheats | ESP Awareness',
  skins: 'Buy Marvel Rivals Unlock All | Kit Skin Preview',
  'patch-day': 'Marvel Rivals Patch Day Checklist | Before You Buy',
  hwid: 'Buy Marvel Rivals HWID Spoofer After Ban | Reset Guide',
  'buy-guide': 'How to Buy Marvel Rivals Hacks 2026',
  bones: 'Buy Marvel Rivals Soft Aim Profiles | Target Select',
  'valve-error': 'NetEase Anti-Cheat Errors | Marvel Rivals UGC & HWID Help',
  external: 'Buy External Marvel Rivals Hacks | Undetected Loader',
  'stream-proof': 'Buy Stream-Proof Marvel Rivals Hacks | OBS Safe',
};

let posts = fs.readFileSync('src/data/blog/posts.ts', 'utf8');
let en = fs.readFileSync('src/i18n/en.ts', 'utf8');

for (const [slug, title] of Object.entries(map)) {
  // posts: title may use " or '; slug may use " or '
  posts = posts.replace(
    new RegExp(`(title:\\s*["'])([^"']*)(["']\\s*,\\s*\\n\\s*slug:\\s*["']${slug}["'])`),
    `$1${title}$3`,
  );
  posts = posts.replace(
    new RegExp(`(slug:\\s*["']${slug}["']\\s*,\\s*\\n\\s*seoTitle:\\s*["'])([^"']*)(["'])`),
    `$1${seoMap[slug]}$3`,
  );

  en = en.replace(
    new RegExp(`(title:\\s*["'])([^"']*)(["']\\s*,\\s*\\n\\s*slug:\\s*["']${slug}["'])`),
    `$1${title}$3`,
  );
}

fs.writeFileSync('src/data/blog/posts.ts', posts);
fs.writeFileSync('src/i18n/en.ts', en);
console.log('Synced remaining titles/seoTitles');
