import {
  SCROLL_IMMERSIVE_BLUR_FROM_PX,
  SCROLL_IMMERSIVE_COMPACT_QUERY,
  SCROLL_IMMERSIVE_COMPACT_SMOOTH_MS,
  SCROLL_IMMERSIVE_COMPACT_TITLE_PAD_PX,
  SCROLL_IMMERSIVE_HEADER_FALLBACK_PX,
  SCROLL_IMMERSIVE_HEADER_SELECTOR,
  SCROLL_IMMERSIVE_HERO_MAX_PX,
  SCROLL_IMMERSIVE_HERO_MAX_VH,
  SCROLL_IMMERSIVE_HERO_MIN_PX,
  SCROLL_IMMERSIVE_HERO_VW,
  SCROLL_IMMERSIVE_PAGE_MAX_PX,
  SCROLL_IMMERSIVE_SCRIM_FROM,
  SCROLL_IMMERSIVE_SCRIM_TO,
  SCROLL_IMMERSIVE_SMOOTH_ALPHA,
  SCROLL_IMMERSIVE_SMOOTH_SNAP,
  SCROLL_IMMERSIVE_TRACK_TRAVEL_FACTOR,
} from "./ScrollImmersiveHero.constants.js";

export type HeroFrame = {
  width: number;
  height: number;
  left: number;
};

export type HeroScrubStyles = {
  stage: {
    top: string;
    width: string;
    height: string;
    marginLeft: string;
  };
  media: {
    position: "absolute";
    inset: "0";
    width: "100%";
    height: "100%";
    maxWidth: "none";
    objectFit: "cover";
    objectPosition: string;
    display: "block";
    pointerEvents: "none";
    userSelect: "none";
    transform: string;
    filter: string;
  };
  scrim: {
    background: string;
  };
  overlay: {
    paddingTop: string;
    paddingBottom: string;
    justifyContent: "flex-end";
    alignItems: "stretch";
    textAlign: "left";
    opacity: string;
  };
};

function clamp01(value: number): number {
  if (Number.isNaN(value) || value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Ease-in-out cubic — even motion across the scrub (no end dump). */
export function easeProgress(progress: number): number {
  const t = clamp01(progress);
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

/** Same curve for blur/scrim so optics track the stage. */
export function easeOptical(progress: number): number {
  return easeProgress(progress);
}

/** Soft follow toward scroll target (used in the rAF loop). */
export function smoothProgressToward(
  current: number,
  target: number,
  alpha: number = SCROLL_IMMERSIVE_SMOOTH_ALPHA,
  snap: number = SCROLL_IMMERSIVE_SMOOTH_SNAP,
): number {
  const next = current + (target - current) * alpha;
  if (Math.abs(target - next) < snap) return target;
  return next;
}

export function isCompactViewport(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(SCROLL_IMMERSIVE_COMPACT_QUERY).matches;
}

export type CompactScrub = {
  progress: number;
  /** Visible part of the hero below the header; follows the scroll exactly. */
  stageHeight: number;
  trackHeight: number;
  settledHeight: number;
  titleHeight: number;
};

/**
 * Compact scrub: the track is one screen tall and the hero is whatever part of
 * it is still below the header, so no gap can open under it. Progress reaches 1
 * exactly when that part is down to the settled size.
 */
export function compactScrub(
  trackTop: number,
  trackHeight: number,
  chromeTop: number,
  settledHeight: number,
  titleHeight: number,
): CompactScrub {
  const settled = Math.min(
    trackHeight,
    Math.max(settledHeight, titleHeight + SCROLL_IMMERSIVE_COMPACT_TITLE_PAD_PX),
  );
  const scrolled = chromeTop - trackTop;
  return {
    progress: clamp01(scrolled / Math.max(trackHeight - settled, 1)),
    stageHeight: Math.min(trackHeight, Math.max(settled, trackHeight - scrolled)),
    trackHeight,
    settledHeight: settled,
    titleHeight,
  };
}

/**
 * Title and cover for a smoothed `progress`. Both are placed from the stage's
 * top, never from the visible height: that one jumps with every scroll step, and
 * a title hanging from it would jump too before easing back.
 */
export function compactLayers(
  progress: number,
  { stageHeight, trackHeight, settledHeight, titleHeight }: CompactScrub,
): { titleTop: number; mediaHeight: number } {
  const t = clamp01(progress);
  const start = trackHeight * 0.58 - titleHeight;
  const end = settledHeight - 24 - titleHeight;
  return {
    // Fast flicks can outrun the follow; then the stage edge carries the title.
    titleTop: Math.max(
      0,
      Math.min(lerp(start, end, t), stageHeight - 8 - titleHeight),
    ),
    mediaHeight: Math.max(stageHeight, lerp(trackHeight, settledHeight, t)),
  };
}

/** Per-frame follow factor for a frame of `dt` ms. */
export function compactSmoothAlpha(dt: number): number {
  return 1 - Math.exp(-dt / SCROLL_IMMERSIVE_COMPACT_SMOOTH_MS);
}

export function measureChromeTop(
  selector: string = SCROLL_IMMERSIVE_HEADER_SELECTOR,
): number {
  if (typeof document === "undefined") return SCROLL_IMMERSIVE_HEADER_FALLBACK_PX;
  const el = document.querySelector(selector);
  if (!el) return SCROLL_IMMERSIVE_HEADER_FALLBACK_PX;
  const h = el.getBoundingClientRect().height;
  return h > 0 ? h : SCROLL_IMMERSIVE_HEADER_FALLBACK_PX;
}

/**
 * Layout viewport width (excludes scrollbar / gutter).
 * Prefer over `innerWidth` so a full-bleed stage at progress 0 cannot
 * force horizontal page scroll.
 */
export function measureViewportWidth(): number {
  if (typeof document === "undefined") {
    return typeof window !== "undefined" ? window.innerWidth || 1 : 1;
  }
  return (
    document.documentElement.clientWidth ||
    window.innerWidth ||
    1
  );
}

/**
 * Settled stage height. When `imageAspect` (width/height) is known, size the
 * box to the photo so landscape/square/portrait scrub gaps match XL behaviour.
 */
export function endHeroHeight(
  viewportWidth: number,
  availableHeight: number,
  imageAspect?: number | null,
): number {
  const endW = endHeroWidth(viewportWidth);
  const legacy = Math.min(
    SCROLL_IMMERSIVE_HERO_MAX_PX,
    Math.max(SCROLL_IMMERSIVE_HERO_MIN_PX, viewportWidth * SCROLL_IMMERSIVE_HERO_VW),
  );
  const fromImage =
    imageAspect && imageAspect > 0 ? endW / imageAspect : legacy;
  const clamped = Math.min(
    SCROLL_IMMERSIVE_HERO_MAX_PX,
    Math.max(SCROLL_IMMERSIVE_HERO_MIN_PX, fromImage),
  );
  return Math.min(clamped, availableHeight * SCROLL_IMMERSIVE_HERO_MAX_VH);
}

export function endHeroWidth(viewportWidth: number): number {
  return Math.min(SCROLL_IMMERSIVE_PAGE_MAX_PX, viewportWidth);
}

/**
 * Track height so scrub scroll distance matches stage height travel.
 * Avoids a long empty band after the box/image have already settled.
 */
export function trackHeightForScrub(
  availableHeight: number,
  settledHeight: number,
  travelFactor: number = SCROLL_IMMERSIVE_TRACK_TRAVEL_FACTOR,
): number {
  const travel = Math.max(availableHeight - settledHeight, 1);
  return availableHeight + travel * travelFactor;
}

export function frameAtProgress(
  progress: number,
  viewportWidth: number,
  availableHeight: number,
  imageAspect?: number | null,
): HeroFrame {
  const t = easeProgress(progress);
  const endW = endHeroWidth(viewportWidth);
  const endH = endHeroHeight(viewportWidth, availableHeight, imageAspect);
  const width = lerp(viewportWidth, endW, t);
  const height = lerp(availableHeight, endH, t);
  const left = (viewportWidth - width) / 2;
  return { width, height, left };
}

export function scrimGradient(progress: number): string {
  const t = easeOptical(progress);
  const a0 = lerp(SCROLL_IMMERSIVE_SCRIM_FROM[0], SCROLL_IMMERSIVE_SCRIM_TO[0], t);
  const a1 = lerp(SCROLL_IMMERSIVE_SCRIM_FROM[1], SCROLL_IMMERSIVE_SCRIM_TO[1], t);
  const a2 = lerp(SCROLL_IMMERSIVE_SCRIM_FROM[2], SCROLL_IMMERSIVE_SCRIM_TO[2], t);
  return `linear-gradient(180deg, rgba(0,0,0,${a0.toFixed(3)}) 0%, rgba(0,0,0,${a1.toFixed(3)}) 45%, rgba(0,0,0,${a2.toFixed(3)}) 100%)`;
}

/**
 * Stage → page hero; blur+scrim dark→clear.
 * Overlay seats flex-end + large bottom pad (optical mid at start → settles
 * on the cover). Horizontal centering of the intro block is CSS on narrow.
 */
export function scrubStyles(
  progress: number,
  viewportWidth: number,
  availableHeight: number,
  chromeTop: number,
  imageAspect?: number | null,
  /** Overrides the eased stage height (compact viewports). */
  stageHeight?: number,
): HeroScrubStyles {
  const t = easeProgress(progress);
  const optical = easeOptical(progress);
  const frame = frameAtProgress(
    progress,
    viewportWidth,
    availableHeight,
    imageAspect,
  );
  const height = stageHeight ?? frame.height;
  const posX = lerp(45, 50, t);
  const posY = lerp(45, 50, t);
  const blur = lerp(SCROLL_IMMERSIVE_BLUR_FROM_PX, 0, optical);

  // flex-end + left: large bottom pad ≈ mid at start → settles on the cover.
  // Keeps credits over the media as the stage shortens (avoids clipping into
  // the track band below).
  const midPad = Math.max(24, height * 0.42);
  const padBottom = lerp(midPad, 24, optical);
  const padTop = 12;

  return {
    stage: {
      top: `${chromeTop}px`,
      width: `${frame.width}px`,
      height: `${height}px`,
      marginLeft: `${frame.left}px`,
    },
    media: {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      maxWidth: "none",
      objectFit: "cover",
      objectPosition: `${posX.toFixed(2)}% ${posY.toFixed(2)}%`,
      display: "block",
      pointerEvents: "none",
      userSelect: "none",
      // Zoom = stage box shrink (object-fit cover). Only a tiny scale while
      // blurred so soft edges don’t flash — one motion with the frame.
      transform: blur > 0.05 ? `scale(${(1 + blur * 0.004).toFixed(4)})` : "none",
      filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none",
    },
    scrim: {
      background: scrimGradient(progress),
    },
    overlay: {
      paddingTop: `${padTop.toFixed(2)}px`,
      paddingBottom: `${padBottom.toFixed(2)}px`,
      justifyContent: "flex-end",
      alignItems: "stretch",
      textAlign: "left",
      opacity: "1",
    },
  };
}

export function progressFromTrack(
  trackTop: number,
  trackHeight: number,
  availableHeight: number,
  chromeTop: number,
): number {
  const scrollable = Math.max(trackHeight - availableHeight, 1);
  return clamp01((chromeTop - trackTop) / scrollable);
}

/** Geometry fingerprint — when this changes mid-scrub we must re-apply. */
export function geometryKey(
  viewportWidth: number,
  availableHeight: number,
  chromeTop: number,
  imageAspect?: number | null,
): string {
  const aspect =
    imageAspect && imageAspect > 0 ? imageAspect.toFixed(4) : "0";
  return `${viewportWidth}|${availableHeight}|${chromeTop}|${aspect}`;
}
