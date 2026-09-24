"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import {
  MEDIA_PRELOAD_ROOT_MARGIN,
  MEDIA_REVEAL_MIN_MS,
  getMediaRevealStyle,
  prepareMediaReveal,
} from "../../../../../utils/mediaReveal.js";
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
 * Reveal uses inline opacity + transition (not CSS classes) so it always animates.
 */
export const Image = React.forwardRef(function Image(
  props: ImageProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "img",
    className,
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
  const shouldReveal = Boolean(reveal && isImg);
  const [inRange, setInRange] = React.useState(!shouldReveal);
  const [revealed, setRevealed] = React.useState(!shouldReveal);
  const localRef = React.useRef<HTMLImageElement | null>(null);
  const cancelRevealRef = React.useRef<(() => void) | null>(null);
  const startedAtRef = React.useRef(0);

  const beginReveal = React.useCallback(
    (img: HTMLImageElement) => {
      if (!img.naturalWidth) return;
      cancelRevealRef.current?.();
      cancelRevealRef.current = prepareMediaReveal(
        img,
        () => setRevealed(true),
        {
          minMs: revealMinMs,
          startedAt: startedAtRef.current || performance.now(),
        },
      );
    },
    [revealMinMs],
  );

  React.useEffect(() => {
    if (!shouldReveal) {
      setInRange(true);
      setRevealed(true);
      return;
    }
    setInRange(false);
    setRevealed(false);
    startedAtRef.current = 0;
    cancelRevealRef.current?.();
    cancelRevealRef.current = null;
  }, [src, shouldReveal]);

  React.useEffect(() => {
    if (!shouldReveal) return;
    const el = localRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      startedAtRef.current = performance.now();
      setInRange(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startedAtRef.current = performance.now();
          setInRange(true);
          io.disconnect();
        }
      },
      { root: null, rootMargin: MEDIA_PRELOAD_ROOT_MARGIN, threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src, shouldReveal]);

  React.useEffect(() => {
    if (!shouldReveal || !inRange) return;
    const img = localRef.current;
    if (img?.complete) beginReveal(img);
  }, [src, shouldReveal, inRange, beginReveal]);

  React.useEffect(
    () => () => {
      cancelRevealRef.current?.();
    },
    [],
  );

  const setRefs = React.useCallback(
    (node: Element | null) => {
      localRef.current = node as HTMLImageElement | null;
      assignRef(ref, node);
    },
    [ref],
  );

  const handleLoad = React.useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      if (shouldReveal) beginReveal(e.currentTarget);
      onLoad?.(e);
    },
    [shouldReveal, beginReveal, onLoad],
  );

  const activeSrc = shouldReveal ? (inRange ? src : undefined) : src;
  const revealStyle = shouldReveal ? getMediaRevealStyle(revealed) : undefined;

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
        className,
      )}
      {...rest}
      style={{ ...style, ...revealStyle }}
    />
  );
}) as <C extends React.ElementType = "img">(
  props: ImageProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
