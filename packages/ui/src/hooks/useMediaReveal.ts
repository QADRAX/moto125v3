import * as React from "react";
import {
  MEDIA_REVEAL_MIN_MS,
  getMediaRevealStyle,
  markMediaRevealed,
  prepareMediaReveal,
  wasMediaRevealed,
  type MediaRevealStyle,
} from "../utils/mediaReveal.js";

export type UseMediaRevealOptions = {
  enabled?: boolean;
  /** Resets reveal state (e.g. src change). */
  resetKey?: unknown;
  minMs?: number;
  /** Ref updated when preload/in-view gate opened. */
  startedAtRef?: React.MutableRefObject<number>;
};

/**
 * Opacity reveal after decode, with minimum skeleton time.
 * Session-revealed srcs start visible so SPA remounts do not replay the fade.
 */
export function useMediaReveal(options: UseMediaRevealOptions = {}): {
  revealed: boolean;
  revealStyle: MediaRevealStyle | undefined;
  beginReveal: (img: HTMLImageElement) => void;
} {
  const {
    enabled = true,
    resetKey,
    minMs = MEDIA_REVEAL_MIN_MS,
    startedAtRef,
  } = options;

  const srcKey = typeof resetKey === "string" ? resetKey : undefined;

  const [revealed, setRevealed] = React.useState(
    () => !enabled || wasMediaRevealed(srcKey),
  );
  const cancelRevealRef = React.useRef<(() => void) | null>(null);

  React.useEffect(() => {
    cancelRevealRef.current?.();
    cancelRevealRef.current = null;
    setRevealed(!enabled || wasMediaRevealed(srcKey));
  }, [resetKey, enabled, srcKey]);

  React.useEffect(
    () => () => {
      cancelRevealRef.current?.();
    },
    [],
  );

  const beginReveal = React.useCallback(
    (img: HTMLImageElement) => {
      if (!enabled || !img.naturalWidth) return;
      cancelRevealRef.current?.();
      cancelRevealRef.current = prepareMediaReveal(
        img,
        () => {
          markMediaRevealed(srcKey);
          setRevealed(true);
        },
        {
          minMs,
          startedAt: startedAtRef?.current || performance.now(),
        },
      );
    },
    [enabled, minMs, startedAtRef, srcKey],
  );

  const revealStyle = enabled ? getMediaRevealStyle(revealed) : undefined;

  return { revealed, revealStyle, beginReveal };
}
