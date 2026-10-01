import * as React from "react";
import {
  MEDIA_REVEAL_MIN_MS,
  getMediaRevealStyle,
  prepareMediaReveal,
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

  const [revealed, setRevealed] = React.useState(!enabled);
  const cancelRevealRef = React.useRef<(() => void) | null>(null);

  React.useEffect(() => {
    cancelRevealRef.current?.();
    cancelRevealRef.current = null;
    setRevealed(!enabled);
  }, [resetKey, enabled]);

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
        () => setRevealed(true),
        {
          minMs,
          startedAt: startedAtRef?.current || performance.now(),
        },
      );
    },
    [enabled, minMs, startedAtRef],
  );

  const revealStyle = enabled ? getMediaRevealStyle(revealed) : undefined;

  return { revealed, revealStyle, beginReveal };
}
