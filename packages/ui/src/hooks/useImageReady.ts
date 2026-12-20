import * as React from "react";

/** Loaded once this session: they show at once the next time. */
const loaded = new Set<string>();

/**
 * Whether an image of fixed size can show, for those drawn inside an SVG.
 * A failed one counts as ready: its placeholder must not stay for ever.
 */
export function useImageReady(src: string | undefined, enabled: boolean) {
  const [done, setDone] = React.useState<string>();
  const ready = !enabled || !src || done === src || loaded.has(src);
  const finish = () => {
    if (!enabled || !src) return;
    loaded.add(src);
    setDone(src);
  };
  return {
    ready,
    imageProps: enabled
      ? {
          onLoad: finish,
          onError: finish,
          className: ready
            ? "opacity-100 transition-opacity duration-300"
            : "opacity-0",
        }
      : {},
  };
}
