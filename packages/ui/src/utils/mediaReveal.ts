/** Preload distance before the image enters the viewport (IntersectionObserver rootMargin). */
export const MEDIA_PRELOAD_ROOT_MARGIN = "800px 0px";

/** Minimum time in skeleton/hidden state before fade-in (cold loads only; cached skips). */
export const MEDIA_REVEAL_MIN_MS = 500;

/** Fade + resize duration (keep in sync with --duration-media in theme.css). */
export const MEDIA_REVEAL_DURATION_MS = 700;

/**
 * Non-linear easings (keep in sync with theme.css).
 * - OUT: expo settle — fade-in + size morph
 * - IN: accelerate away — fade-out
 */
export const MEDIA_REVEAL_EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
export const MEDIA_REVEAL_EASE_IN = "cubic-bezier(0.7, 0, 0.84, 0)";

/** Fallback max width when the host has not been measured yet (tests / SSR). */
export const MEDIA_BOX_FALLBACK_MAX_WIDTH = 640;

export type PrepareMediaRevealOptions = {
  minMs?: number;
  startedAt?: number;
};

export type MediaBoxSize = {
  width: number;
  height: number;
};

export type MediaRevealStyle = {
  opacity: number;
  /** Stable string — never change easing when toggling opacity. */
  transition: string;
};

export type MediaBoxStyle = {
  width: number;
  height: number;
  maxWidth: "100%";
  /** Stable string — never omit when size changes. */
  transition: string;
};

const OPACITY_TRANSITION = `opacity ${MEDIA_REVEAL_DURATION_MS}ms ${MEDIA_REVEAL_EASE_OUT}`;
const BOX_TRANSITION = [
  `width ${MEDIA_REVEAL_DURATION_MS}ms ${MEDIA_REVEAL_EASE_OUT}`,
  `height ${MEDIA_REVEAL_DURATION_MS}ms ${MEDIA_REVEAL_EASE_OUT}`,
].join(", ");

/** Opacity + stable transition (same pattern as TransitionProofDemo). */
export function getMediaCrossfadeStyle(visible: boolean): MediaRevealStyle {
  return {
    opacity: visible ? 1 : 0,
    transition: OPACITY_TRANSITION,
  };
}

/** Inline opacity helper for the Image atom. */
export function getMediaRevealStyle(visible: boolean): MediaRevealStyle {
  return getMediaCrossfadeStyle(visible);
}

/** Size + stable transition. */
export function getMediaBoxStyle(size: MediaBoxSize): MediaBoxStyle {
  return {
    width: size.width,
    height: size.height,
    maxWidth: "100%",
    transition: BOX_TRANSITION,
  };
}

/** True when the user prefers reduced motion (SSR-safe: false). */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Skeleton size before we know the image — full available width, 3:2 height. */
export function provisionalMediaBox(maxWidth: number): MediaBoxSize {
  const width = Math.max(1, Math.round(maxWidth));
  return { width, height: Math.round((width * 2) / 3) };
}

/**
 * Final painted size: fit natural pixels into maxWidth (never upscale).
 */
export function computeMediaDisplaySize(
  naturalWidth: number,
  naturalHeight: number,
  maxWidth: number,
): MediaBoxSize {
  const maxW = Math.max(1, maxWidth);
  if (naturalWidth <= 0 || naturalHeight <= 0) {
    return provisionalMediaBox(maxW);
  }
  const scale = Math.min(1, maxW / naturalWidth);
  return {
    width: Math.round(naturalWidth * scale),
    height: Math.round(naturalHeight * scale),
  };
}

export function mediaBoxEquals(a: MediaBoxSize, b: MediaBoxSize): boolean {
  return a.width === b.width && a.height === b.height;
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function scheduleAfterPaint(callback: () => void): () => void {
  let raf2 = 0;
  let cancelled = false;
  const raf1 = requestAnimationFrame(() => {
    raf2 = requestAnimationFrame(() => {
      if (!cancelled) callback();
    });
  });

  return () => {
    cancelled = true;
    cancelAnimationFrame(raf1);
    if (raf2) cancelAnimationFrame(raf2);
  };
}

/** Decode an URL off-DOM so we know natural size before swapping the visible <img>. */
export function preloadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to preload ${src}`));
    img.src = src;
  });
}

/** True when the browser already has decoded pixels (cache / prior load). */
export function isCachedImage(img: HTMLImageElement): boolean {
  return Boolean(img.complete && img.naturalWidth > 0);
}

/** Session-scoped srcs that already completed a reveal (SPA remount fast-path). */
const revealedMediaSrcs = new Set<string>();

export function wasMediaRevealed(src: string | undefined | null): boolean {
  return Boolean(src && revealedMediaSrcs.has(src));
}

export function markMediaRevealed(src: string | undefined | null): void {
  if (src) revealedMediaSrcs.add(src);
}

/** Test helper — clears the session reveal cache. */
export function clearMediaRevealCache(): void {
  revealedMediaSrcs.clear();
}

/**
 * Decode → wait minMs → after paint → onReady (Image atom).
 * Cached images skip the minimum skeleton hold.
 */
export function prepareMediaReveal(
  img: HTMLImageElement,
  onReady: () => void,
  options: PrepareMediaRevealOptions = {},
): () => void {
  if (!img.naturalWidth) return () => {};

  const requestedMin =
    options.minMs ?? (prefersReducedMotion() ? 0 : MEDIA_REVEAL_MIN_MS);
  const minMs = isCachedImage(img) ? 0 : requestedMin;
  const startedAt = options.startedAt ?? performance.now();

  let cancelled = false;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  let cancelPaint: (() => void) | null = null;

  const run = async () => {
    try {
      if (typeof img.decode === "function") {
        await img.decode();
      }
    } catch {
      // ignore decode errors
    }
    if (cancelled) return;

    const wait = Math.max(0, minMs - (performance.now() - startedAt));

    timeoutId = setTimeout(() => {
      if (cancelled) return;
      cancelPaint = scheduleAfterPaint(onReady);
    }, wait);
  };

  void run();

  return () => {
    cancelled = true;
    if (timeoutId != null) clearTimeout(timeoutId);
    cancelPaint?.();
  };
}
