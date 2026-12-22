"use client";

import { useEffect, type RefObject } from "react";
import {
  glidePosition,
  glideTarget,
  releaseVelocity,
  type DragSample,
} from "../drag.utils.js";

/** Pixels the mouse moves before a press becomes a drag instead of a click. */
const DRAG_THRESHOLD = 6;
/** The click that ends a drag comes right after it: ignore it. */
const SUPPRESS_CLICK_MS = 180;

/**
 * Drag with the mouse as if it were a finger: the list follows the pointer and,
 * on release, glides in one movement to the card where the throw ends.
 * Touch scrolling stays native.
 */
export function useMouseDragInertia(
  listRef: RefObject<HTMLUListElement | null>,
  opts: {
    snap: boolean;
    pauseOnTouchDrag: boolean;
    setPaused: (v: boolean) => void;
    setDraggingMouse: (v: boolean) => void;
    setInertiaRunning: (v: boolean) => void;
    getOffsets: () => { offsets: number[]; idx: number };
  },
) {
  const {
    snap,
    pauseOnTouchDrag,
    setPaused,
    setDraggingMouse,
    setInertiaRunning,
    getOffsets,
  } = opts;

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    let pointerId: number | null = null;
    let isDragging = false;
    let startX = 0;
    let startScroll = 0;
    let samples: DragSample[] = [];
    let rafId: number | null = null;
    let suppressClicksUntil = 0;

    const stopGlide = () => {
      if (rafId == null) return;
      cancelAnimationFrame(rafId);
      rafId = null;
      setInertiaRunning(false);
    };

    const glide = (velocity: number) => {
      const from = el.scrollLeft;
      const to = glideTarget({
        from,
        velocity,
        max: el.scrollWidth - el.clientWidth,
        offsets: snap ? getOffsets().offsets : [],
      });
      const reduced = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduced || Math.abs(to - from) < 1) {
        el.scrollLeft = to;
        return;
      }

      setInertiaRunning(true);
      const start = performance.now();
      const step = (now: number) => {
        const position = glidePosition(from, to, now - start);
        el.scrollLeft = position;
        if (position === to) {
          rafId = null;
          setInertiaRunning(false);
        } else {
          rafId = requestAnimationFrame(step);
        }
      };
      rafId = requestAnimationFrame(step);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      stopGlide();
      pointerId = e.pointerId;
      isDragging = false;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      samples = [{ x: e.clientX, t: performance.now() }];
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerEnd);
      window.addEventListener("pointercancel", onPointerEnd);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      if (!isDragging) {
        if (Math.abs(e.clientX - startX) <= DRAG_THRESHOLD) return;
        isDragging = true;
        // Start from here, so the list does not jump by the threshold.
        startX = e.clientX;
        // Before React renders it: snapping would fight the first moves.
        el.style.scrollSnapType = "none";
        el.setPointerCapture?.(e.pointerId);
        setDraggingMouse(true);
      }
      e.preventDefault();
      el.scrollLeft = startScroll - (e.clientX - startX);
      samples = [...samples.slice(-9), { x: e.clientX, t: performance.now() }];
    };

    const release = () => {
      pointerId = null;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
    };

    const onPointerEnd = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      release();
      if (!isDragging) return;
      isDragging = false;
      suppressClicksUntil = performance.now() + SUPPRESS_CLICK_MS;
      glide(releaseVelocity(samples, performance.now()));
      setDraggingMouse(false);
    };

    const onClickCapture = (e: MouseEvent) => {
      if (performance.now() > suppressClicksUntil) return;
      e.preventDefault();
      e.stopPropagation();
    };

    // The cards are links with photos: the browser would start dragging those
    // and cancel our gesture.
    const onDragStart = (e: DragEvent) => e.preventDefault();

    const onTouchStart = () => pauseOnTouchDrag && setPaused(true);
    const onTouchEnd = () => pauseOnTouchDrag && setPaused(false);

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("click", onClickCapture, true);
    el.addEventListener("dragstart", onDragStart);
    el.addEventListener("wheel", stopGlide, { passive: true });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchcancel", onTouchEnd);

    return () => {
      release();
      if (rafId != null) cancelAnimationFrame(rafId);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("click", onClickCapture, true);
      el.removeEventListener("dragstart", onDragStart);
      el.removeEventListener("wheel", stopGlide);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [
    listRef,
    snap,
    pauseOnTouchDrag,
    setPaused,
    setDraggingMouse,
    setInertiaRunning,
    getOffsets,
  ]);
}
