"use client";

import { useMemo, useRef, useState, useCallback } from "react";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { CarouselList } from "./CarouselList.js";
import { getOffsets, scrollToIndex } from "./utils.js";
import { useAutoRotation } from "./hooks/useAutoRotation.js";
import { useHoverPause } from "./hooks/useHoverPause.js";
import { useMouseDragInertia } from "./hooks/useMouseDragInertia.js";
import type { AutoCarouselProps } from "./AutoCarousel.type.js";
import { autoCarouselStyles } from "./AutoCarousel.styles.js";

/**
 * Auto-rotating horizontal carousel with optional mouse drag, inertia, and snap.
 */
export function AutoCarousel({
  children,
  intervalMs = 5000,
  pauseOnHover = true,
  pauseOnTouchDrag = true,
  snap = true,
  ariaLabel,
  className,
  slots,
  slotProps,
}: AutoCarouselProps) {
  const m = useUiMessages();
  const listRef = useRef<HTMLUListElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [draggingMouse, setDraggingMouse] = useState(false);
  const [inertiaRunning, setInertiaRunning] = useState(false);

  const slot = useSlots(autoCarouselStyles, {
    slots,
    slotProps,
    className,
    extras: { root: { "aria-label": ariaLabel ?? m.media.carouselAria } },
  });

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
    <slot.root.Component {...slot.root.props}>
      <CarouselList
        ref={listRef}
        snapping={snap && !draggingMouse && !inertiaRunning}
        draggingMouse={draggingMouse}
      >
        {items.map((child, i) => (
          <slot.item.Component
            component="li"
            key={i}
            data-index={i}
            {...slot.item.props}
          >
            {child}
          </slot.item.Component>
        ))}
      </CarouselList>
    </slot.root.Component>
  );
}
