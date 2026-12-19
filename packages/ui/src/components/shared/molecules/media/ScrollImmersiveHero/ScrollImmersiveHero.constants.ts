/**
 * Fallback track length in viewport heights (only before first paint / explicit override).
 * Live track height is derived from stage travel — see `trackHeightForScrub`.
 */
export const SCROLL_IMMERSIVE_DEFAULT_TRACK_VH = 2.15;

/**
 * Scrollable track beyond the sticky stage = heightTravel × this factor.
 * 1.15 ≈ legacy 2.15dvh when the stage settles near zero height.
 */
export const SCROLL_IMMERSIVE_TRACK_TRAVEL_FACTOR = 1.15;

/** Matches theme `--max-width-page` / legacy article hero column. */
export const SCROLL_IMMERSIVE_PAGE_MAX_PX = 1200;

/** Legacy HeroBackdrop height: clamp(260px, 45vw, 700px) — fallback before image aspect is known. */
export const SCROLL_IMMERSIVE_HERO_MIN_PX = 260;
export const SCROLL_IMMERSIVE_HERO_VW = 0.45;
export const SCROLL_IMMERSIVE_HERO_MAX_PX = 700;
export const SCROLL_IMMERSIVE_HERO_MAX_VH = 0.9;

/** Fallback when `#main-header` is missing (Tailwind `h-14`). */
export const SCROLL_IMMERSIVE_HEADER_FALLBACK_PX = 56;

export const SCROLL_IMMERSIVE_HEADER_SELECTOR = "#main-header";

/**
 * Viewports where the settled cover is much shorter than the screen. The stage
 * shrinks 1:1 with the scroll there, so the content below stays attached to it
 * instead of leaving a blank band. Keep in sync with the query in `theme.css`.
 */
export const SCROLL_IMMERSIVE_COMPACT_QUERY =
  "(max-width: 767.98px), (orientation: portrait)";

/** Vertical room kept around the title when it is taller than the cover. */
export const SCROLL_IMMERSIVE_COMPACT_TITLE_PAD_PX = 40;

/** Time constant of the compact scrub's soft follow (any refresh rate). */
export const SCROLL_IMMERSIVE_COMPACT_SMOOTH_MS = 90;

/** Share of the scrub over which the scroll cue fades out. */
export const SCROLL_IMMERSIVE_CUE_FADE = 0.2;

/** Media blur at progress 0 → 0 at progress 1. */
export const SCROLL_IMMERSIVE_BLUR_FROM_PX = 16;

/** Scrim black alphas [top, mid, bottom] at start (dark) and end (settled). */
export const SCROLL_IMMERSIVE_SCRIM_FROM = [0.45, 0.62, 0.9] as const;
export const SCROLL_IMMERSIVE_SCRIM_TO = [0.0, 0.35, 0.75] as const;

/**
 * rAF lerp factor toward scroll target (0–1). Higher = snappier; lower = softer.
 * Avoid CSS layout transitions — they fight scrub and break mid-resize.
 */
export const SCROLL_IMMERSIVE_SMOOTH_ALPHA = 0.2;

/** Snap displayed progress when within this of the target. */
export const SCROLL_IMMERSIVE_SMOOTH_SNAP = 0.0008;
