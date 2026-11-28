/** Approved Marvel Rivals gameplay screenshots (Supabase import). */
export const mediaLibrary = [
  {
    "id": "marvel-rivals-esp-duel",
    "src": "/images/hero/marvel-rivals-esp-duel.webp",
    "blogSrc": "/images/blog/marvel-rivals-esp-duel.webp",
    "alt": "Marvel Rivals team fight with player ESP boxes and hero name tags on rivals",
    "caption": "Team fight ESP",
    "captionDesc": "Boxes and tags in a live skirmish"
  },
  {
    "id": "marvel-rivals-aim-overlay",
    "src": "/images/hero/marvel-rivals-aim-overlay.webp",
    "blogSrc": "/images/blog/marvel-rivals-aim-overlay.webp",
    "alt": "Marvel Rivals soft aim circle and ESP skeleton on a mid-range target",
    "caption": "Soft aim live",
    "captionDesc": "FOV ring with skeleton ESP"
  },
  {
    "id": "marvel-rivals-menu-visuals",
    "src": "/images/hero/marvel-rivals-menu-visuals.webp",
    "blogSrc": "/images/blog/marvel-rivals-menu-visuals.webp",
    "alt": "Marvel Rivals cheat menu Visuals tab with player ESP and skeleton toggles",
    "caption": "Visuals menu",
    "captionDesc": "Player ESP and bone overlays"
  },
  {
    "id": "marvel-rivals-menu-world",
    "src": "/images/hero/marvel-rivals-menu-world.webp",
    "blogSrc": "/images/blog/marvel-rivals-menu-world.webp",
    "alt": "Marvel Rivals cheat World tab showing hero logic and cooldown ESP options",
    "caption": "World ESP",
    "captionDesc": "Abilities, mines, and map objects"
  },
  {
    "id": "marvel-rivals-menu-aimbot",
    "src": "/images/hero/marvel-rivals-menu-aimbot.webp",
    "blogSrc": "/images/blog/marvel-rivals-menu-aimbot.webp",
    "alt": "Marvel Rivals aimbot settings menu with smoothing and target presets",
    "caption": "Aimbot menu",
    "captionDesc": "Smoothing, FOV, and key binds"
  },
  {
    "id": "marvel-rivals-menu-misc",
    "src": "/images/hero/marvel-rivals-menu-misc.webp",
    "blogSrc": "/images/blog/marvel-rivals-menu-misc.webp",
    "alt": "Marvel Rivals cheat Misc tab with skin changer and utility modules",
    "caption": "Misc & skins",
    "captionDesc": "Skin changer and extras"
  },
  {
    "id": "marvel-rivals-map-control",
    "src": "/images/hero/marvel-rivals-map-control.webp",
    "blogSrc": "/images/blog/marvel-rivals-map-control.webp",
    "alt": "Marvel Rivals Convergence map with ESP markers on objectives and players",
    "caption": "Objective ESP",
    "captionDesc": "Control point awareness overlay"
  },
  {
    "id": "marvel-rivals-street-esp",
    "src": "/images/hero/marvel-rivals-street-esp.webp",
    "blogSrc": "/images/blog/marvel-rivals-street-esp.webp",
    "alt": "Marvel Rivals urban lane with distance ESP readouts on multiple heroes",
    "caption": "Street awareness",
    "captionDesc": "Distance tags on a city lane"
  },
  {
    "id": "marvel-rivals-clutch-fight",
    "src": "/images/hero/marvel-rivals-clutch-fight.webp",
    "blogSrc": "/images/blog/marvel-rivals-clutch-fight.webp",
    "alt": "Marvel Rivals close-quarters fight with ESP health bars and aim assist",
    "caption": "Clutch range",
    "captionDesc": "Health ESP in a tight duel"
  }
] as const;

export type MediaAsset = (typeof mediaLibrary)[number];

export function mediaById(id: string): MediaAsset {
  const hit = mediaLibrary.find((m) => m.id === id);
  if (!hit) throw new Error(`Unknown media id: ${id}`);
  return hit;
}

/** Rotate blog/product cover images across the approved set. */
export function mediaForIndex(index: number): MediaAsset {
  return mediaLibrary[Math.abs(index) % mediaLibrary.length];
}
