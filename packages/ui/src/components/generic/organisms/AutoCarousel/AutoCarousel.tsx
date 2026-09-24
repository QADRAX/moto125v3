"use client";

import * as React from "react";
import { useMemo, useRef, useState, useCallback } from "react";
import type { ReactNode } from "react";
import { Box } from "../../atoms/Box/Box.js";
import { CarouselList } from "./CarouselList.js";
import { getOffsets, scrollToIndex, handleCardClick } from "./utils.js";
import { useAutoRotation } from "./hooks/useAutoRotation.js";
import { useHoverPause } from "./hooks/useHoverPause.js";
import { useMouseDragInertia } from "./hooks/useMouseDragInertia.js";
import type { AutoCarouselProps } from "./AutoCarousel.type.js";

/**
 * Auto-rotating carousel with mouse drag + inertia — parity with moto125-ui AutoCarousel.
 * Touch scrolling stays native; mouse drag has threshold, inertia and optional snap.
 */
export function AutoCarousel({
  children,
  intervalMs = 5000,
  pauseOnHover = true,
  pauseOnTouchDrag = true,
  snap = true,
  ariaLabel = "Carrusel",
  className,
}: AutoCarouselProps) {
  const listRef = useRef<HTMLUListElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [draggingMouse, setDraggingMouse] = useState(false);
  const [inertiaRunning, setInertiaRunning] = useState(false);

  const items = useMemo(
    () => (Array.isArray(children) ? children : [children]),
    [children],
  );

  const getOffsetsCb = useCallback(() => getOffsets(listRef.current), []);
  const scrollToIndexCb = useCallback(
    (idx: number) => scrollToIndex(listRef.current, idx),
    [],
  );

  useAutoRotation(listRef, {
    intervalMs,
    paused,
    draggingMouse,
    inertiaRunning,
    getOffsets: getOffsetsCb,
    scrollToIndex: scrollToIndexCb,
  });

  useHoverPause(listRef, { pauseOnHover, setPaused });

  useMouseDragInertia(listRef, {
    snap,
    pauseOnTouchDrag,
    setPaused,
    setDraggingMouse,
    setInertiaRunning,
    getOffsets: getOffsetsCb,
  });

  return (
    <Box className={["relative -mx-4 px-4", className].filter(Boolean).join(" ")} aria-label={ariaLabel}>
      <CarouselList
        ref={listRef}
        snapping={snap && !draggingMouse && !inertiaRunning}
        draggingMouse={draggingMouse}
      >
        {items.map((child, i) => (
          <Box
            component="li"
            key={i}
            data-index={i}
            className="snap-start flex-none w-[260px] sm:w-[300px] lg:w-[340px]"
            onClick={handleCardClick}
          >
            {child}
          </Box>
        ))}
      </CarouselList>
    </Box>
  );
}
