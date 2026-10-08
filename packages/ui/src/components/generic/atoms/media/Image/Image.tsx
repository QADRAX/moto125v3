"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import {
  MEDIA_REVEAL_MIN_MS,
  wasMediaRevealed,
} from "../../../../../utils/mediaReveal.js";
import { useMediaInView } from "../../../../../hooks/useMediaInView.js";
import { useMediaReveal } from "../../../../../hooks/useMediaReveal.js";
import { imageVariants } from "./Image.variants.js";
import type { ImageProps } from "./Image.type.js";

function assignRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (!ref) return;
  if (typeof ref === "function") {
    ref(value);
    return;
  }
  (ref as React.MutableRefObject<T | null>).current = value;
}

/**
 * Responsive image with object-fit / aspect helpers.
 * Reveal/IO live in hooks — this atom paints.
 */
export const Image = React.forwardRef(function Image(
  props: ImageProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "img",
    sx,
    alt = "",
    fit,
    aspectRatio,
    fullWidth,
    boxHeight,
    boxWidth,
    boxMaxHeight,
    boxMaxWidth,
    interactive = false,
    display,
    reveal = true,
    revealMinMs = MEDIA_REVEAL_MIN_MS,
    loading,
    decoding,
    onLoad,
    src,
    style,
    ...rest
  } = props;

  const isImg = Component === "img" || Component === undefined;
  // Snapshot per src — do not re-read after markMediaRevealed mid-mount.
  const previouslyRevealed = React.useMemo(
    () => typeof src === "string" && wasMediaRevealed(src),
    [src],
  );
  const shouldReveal = Boolean(reveal && isImg && !previouslyRevealed);

  const {
    ref: localRef,
    inRange,
    enteredAtRef,
  } = useMediaInView<HTMLImageElement>({
    enabled: shouldReveal,
    resetKey: src,
  });

  const { revealStyle, beginReveal } = useMediaReveal({
    enabled: shouldReveal,
    resetKey: src,
    minMs: revealMinMs,
    startedAtRef: enteredAtRef,
  });

  React.useEffect(() => {
    if (!shouldReveal || !inRange) return;
    const img = localRef.current;
    if (img?.complete) beginReveal(img);
  }, [src, shouldReveal, inRange, beginReveal, localRef]);

  const setRefs = React.useCallback(
    (node: Element | null) => {
      localRef.current = node as HTMLImageElement | null;
      assignRef(ref, node);
    },
    [ref, localRef],
  );

  const handleLoad = React.useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      if (shouldReveal) beginReveal(e.currentTarget);
      onLoad?.(e);
    },
    [shouldReveal, beginReveal, onLoad],
  );

  const activeSrc = shouldReveal ? (inRange ? src : undefined) : src;

  return (
    <Component
      ref={setRefs as never}
      src={activeSrc}
      alt={alt}
      loading={
        loading ?? (shouldReveal ? (inRange ? "eager" : undefined) : undefined)
      }
      decoding={decoding ?? (shouldReveal ? "async" : undefined)}
      onLoad={isImg ? handleLoad : onLoad}
      className={cn(
        imageVariants({ fit, aspectRatio, interactive }),
        fullWidth && "w-full",
        sxToClassName({
          height: boxHeight,
          width: boxWidth,
          maxHeight: boxMaxHeight,
          maxWidth: boxMaxWidth,
          display,
          ...sx,
        }),
      )}
      {...rest}
      style={{ ...style, ...revealStyle }}
    />
  );
}) as <C extends React.ElementType = "img">(
  props: ImageProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
