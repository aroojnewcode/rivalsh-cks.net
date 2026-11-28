import { mediaLibrary, mediaById, type MediaAsset } from './mediaLibrary';

/** Marvel Rivals Hacks gameplay screenshots — every entry includes alt text. */

export interface GameplayImage {
  id: string;
  src: string;
  /** Blog cover / card path (same asset under /images/blog). */
  blogSrc: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

function fromMedia(asset: MediaAsset): GameplayImage {
  return {
    id: asset.id,
    src: asset.blogSrc,
    blogSrc: asset.blogSrc,
    alt: asset.alt,
    caption: asset.caption,
    captionDesc: asset.captionDesc,
  };
}

/** Stable keys used by product galleries — mapped onto the approved screenshot set. */
export const gameplayImages = {
  espMapOverlay: fromMedia(mediaById('marvel-rivals-esp-duel')),
  vehicleEsp: fromMedia(mediaById('marvel-rivals-street-esp')),
  combatOverlay: fromMedia(mediaById('marvel-rivals-clutch-fight')),
  aimbotFov: fromMedia(mediaById('marvel-rivals-aim-overlay')),
  airEsp: fromMedia(mediaById('marvel-rivals-map-control')),
  groundEsp: fromMedia(mediaById('marvel-rivals-street-esp')),
  mapOverlayIcon: fromMedia(mediaById('marvel-rivals-map-control')),
  hackResults: fromMedia(mediaById('marvel-rivals-esp-duel')),
  menuVisuals: fromMedia(mediaById('marvel-rivals-menu-visuals')),
  menuWorld: fromMedia(mediaById('marvel-rivals-menu-world')),
  menuAimbot: fromMedia(mediaById('marvel-rivals-menu-aimbot')),
  menuMisc: fromMedia(mediaById('marvel-rivals-menu-misc')),
} as const satisfies Record<string, GameplayImage>;

export type GameplayImageId = keyof typeof gameplayImages;

export function getGameplayImage(id: GameplayImageId): GameplayImage {
  return gameplayImages[id];
}

/** Flat list for cycling blog covers. */
export const gameplayImageList = Object.values(gameplayImages);

export const NEW_BLOG_COVERS = mediaLibrary.map((m) => m.blogSrc);

export const NEW_BLOG_ALTS: Record<string, string> = Object.fromEntries(
  mediaLibrary.map((m) => [m.blogSrc, m.alt]),
);
