"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import {
  MEDIA_BOX_FALLBACK_MAX_WIDTH,
  MEDIA_PRELOAD_ROOT_MARGIN,
  MEDIA_REVEAL_DURATION_MS,
  MEDIA_REVEAL_MIN_MS,
  type MediaBoxSize,
  type MediaBoxStyle,
  type MediaRevealStyle,
  computeMediaDisplaySize,
  getMediaBoxStyle,
  getMediaCrossfadeStyle,
  isCachedImage,
  markMediaRevealed,
  prefersReducedMotion,
  preloadImage,
  provisionalMediaBox,
  sleep,
  wasMediaRevealed,
} from "./mediaReveal.js";

export type UseMediaBoxRevealOptions = {
  /** Load immediately (skip IntersectionObserver). Default false. */
  priority?: boolean;
};

export type UseMediaBoxRevealResult = {
  box: MediaBoxSize | null;
  displaySrc: string;
  visible: boolean;
  inRange: boolean;
  frameStyle: MediaBoxStyle | { maxWidth: "100%" };
  imageStyle: MediaRevealStyle;
  skeletonStyle: MediaRevealStyle;
};

function revealDurationMs(): number {
  // Keep motion visible even when OS asks to reduce — shorten sleeps only.
  return MEDIA_REVEAL_DURATION_MS;
}

function revealMinMs(): number {
  return prefersReducedMotion()
    ? Math.min(200, MEDIA_REVEAL_MIN_MS)
    : MEDIA_REVEAL_MIN_MS;
}

/**
 * Box morph + image↔skeleton crossfade.
 * Uses flushSync so the browser paints the "from" state before we change
 * width/height/opacity — required for CSS transitions to run.
 * Cached / session-revealed srcs skip the skeleton hold.
 */
export function useMediaBoxReveal(
  src: string,
  hostRef: React.RefObject<HTMLElement | null>,
  options: UseMediaBoxRevealOptions = {},
): UseMediaBoxRevealResult {
  const { priority = false } = options;

  const [displaySrc, setDisplaySrc] = React.useState(src);
  const [visible, setVisible] = React.useState(() => wasMediaRevealed(src));
  const [box, setBox] = React.useState<MediaBoxSize | null>(null);
  const [inRange, setInRange] = React.useState(
    () => priority || wasMediaRevealed(src),
  );

  const seqRef = React.useRef(0);
  const boxRef = React.useRef<MediaBoxSize | null>(null);
  const lastPhotoRef = React.useRef<MediaBoxSize | null>(null);
  const armedRef = React.useRef(priority || wasMediaRevealed(src));

  React.useLayoutEffect(() => {
    if (boxRef.current) return;
    const provisional = provisionalMediaBox(
      hostRef.current?.clientWidth || MEDIA_BOX_FALLBACK_MAX_WIDTH,
    );
    boxRef.current = provisional;
    setBox(provisional);
  }, [hostRef]);

  React.useEffect(() => {
    if (priority || wasMediaRevealed(src)) {
      armedRef.current = true;
      setInRange(true);
      return;
    }
    if (armedRef.current) return;

    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      armedRef.current = true;
      setInRange(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          armedRef.current = true;
          setInRange(true);
          io.disconnect();
        }
      },
      { root: null, rootMargin: MEDIA_PRELOAD_ROOT_MARGIN, threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [priority, hostRef, src]);

  React.useEffect(() => {
    if (!inRange) return;

    const seq = ++seqRef.current;
    const target = src;
    const duration = revealDurationMs();
    const minHold = revealMinMs();
    const sessionKnown = wasMediaRevealed(target);

    void (async () => {
      // Leave the effect call stack — flushSync is a no-op during lifecycle.
      await Promise.resolve();
      if (seqRef.current !== seq) return;

      const prevPhoto = lastPhotoRef.current;

      // 1) Fade out (keep previous box) — skip when remounting a known src
      if (prevPhoto && !sessionKnown) {
        flushSync(() => {
          setVisible(false);
        });
        if (duration > 0) await sleep(duration);
        if (seqRef.current !== seq) return;
      }

      // 2) Preload while hidden / on skeleton
      let next: MediaBoxSize;
      let cached = false;
      try {
        const img = await preloadImage(target);
        if (seqRef.current !== seq) return;
        cached = isCachedImage(img);
        try {
          await img.decode?.();
        } catch {
          /* ignore */
        }
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) {
          next = prevPhoto ?? boxRef.current!;
        } else {
          next = computeMediaDisplaySize(
            img.naturalWidth,
            img.naturalHeight,
            hostRef.current?.clientWidth || MEDIA_BOX_FALLBACK_MAX_WIDTH,
          );
        }
      } catch {
        if (seqRef.current !== seq) return;
        next = prevPhoto ?? boxRef.current!;
      }

      if (seqRef.current !== seq) return;

      // 3) Skeleton hold only for cold network loads (not cache / session remount)
      if (minHold > 0 && !cached && !sessionKnown) {
        await sleep(minHold);
        if (seqRef.current !== seq) return;
      }

      // 4) Swap src while still hidden at previous size
      flushSync(() => {
        setDisplaySrc(target);
      });

      // 5) Resize + fade-in together
      boxRef.current = next;

      flushSync(() => {
        setBox(next);
        lastPhotoRef.current = next;
        setVisible(true);
        markMediaRevealed(target);
      });

      if (duration > 0 && !sessionKnown) {
        await sleep(duration);
        if (seqRef.current !== seq) return;
      }
    })();
  }, [src, inRange, hostRef]);

  const frameStyle: MediaBoxStyle | { maxWidth: "100%" } = box
    ? getMediaBoxStyle(box)
    : { maxWidth: "100%" };

  return {
    box,
    displaySrc,
    visible,
    inRange,
    frameStyle,
    imageStyle: getMediaCrossfadeStyle(visible),
    skeletonStyle: getMediaCrossfadeStyle(!visible),
  };
}
