import * as React from "react";

import { DRAG_FROM_PX, GLIDE_MS } from "./ScrollRail.constants.js";

const PRESSED = '[aria-pressed="true"], [aria-current="location"]';

/**
 * Tracks which sides of a rail hide choices, and keeps the pressed choice in
 * view when it changes.
 */
export function useScrollRail() {
  const ref = React.useRef<HTMLDivElement>(null);
  const shown = React.useRef<Element | null>(null);
  const [more, setMore] = React.useState({ before: false, after: false });

  const measure = React.useCallback(() => {
    const rail = ref.current;
    if (!rail) return;
    const before = rail.scrollLeft > 1;
    const after = rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 1;
    setMore((last) =>
      last.before === before && last.after === after ? last : { before, after },
    );
  }, []);

  // The choices change with the filters: look again after every render.
  React.useEffect(() => {
    const rail = ref.current;
    const pressed = rail?.querySelector<HTMLElement>(PRESSED) ?? null;
    if (rail && pressed && pressed !== shown.current) {
      const from = rail.getBoundingClientRect();
      const to = pressed.getBoundingClientRect();
      rail.scrollLeft += to.left + to.width / 2 - (from.left + from.width / 2);
    }
    shown.current = pressed;
    measure();
  });

  React.useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  /** Moves almost one screen of choices. */
  const page = (direction: 1 | -1) => {
    const rail = ref.current;
    if (rail) rail.scrollLeft += direction * rail.clientWidth * 0.8;
  };

  return { ref, more, measure, page };
}

/**
 * Moves the rail with the mouse as a finger would: drag, release with speed,
 * or turn the wheel. Touch already scrolls on its own.
 */
export function useRailDrag(ref: React.RefObject<HTMLDivElement | null>) {
  React.useEffect(() => {
    const rail = ref.current;
    if (!rail) return;
    let press: { x: number; scroll: number } | null = null;
    let dragged = false;
    let last = { x: 0, time: 0, speed: 0 };

    const down = (event: PointerEvent) => {
      dragged = false;
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      press = { x: event.clientX, scroll: rail.scrollLeft };
      last = { x: event.clientX, time: event.timeStamp, speed: 0 };
    };
    const move = (event: PointerEvent) => {
      if (!press) return;
      const travel = event.clientX - press.x;
      if (!dragged && Math.abs(travel) < DRAG_FROM_PX) return;
      dragged = true;
      rail.style.scrollBehavior = "auto";
      rail.scrollLeft = press.scroll - travel;
      const elapsed = event.timeStamp - last.time;
      if (elapsed > 0)
        last = {
          x: event.clientX,
          time: event.timeStamp,
          speed: (event.clientX - last.x) / elapsed,
        };
    };
    const up = (event: PointerEvent) => {
      if (!press) return;
      press = null;
      rail.style.scrollBehavior = "";
      const resting = event.timeStamp - last.time > 80;
      if (dragged && !resting) rail.scrollLeft -= last.speed * GLIDE_MS;
    };
    // The release of a drag is not a choice.
    const click = (event: MouseEvent) => {
      if (!dragged) return;
      dragged = false;
      event.preventDefault();
      event.stopPropagation();
    };
    const wheel = (event: WheelEvent) => {
      const hidden = rail.scrollWidth - rail.clientWidth;
      if (hidden <= 0 || Math.abs(event.deltaX) >= Math.abs(event.deltaY))
        return;
      event.preventDefault();
      rail.scrollLeft += event.deltaY;
    };

    rail.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    rail.addEventListener("click", click, true);
    rail.addEventListener("wheel", wheel, { passive: false });
    return () => {
      rail.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      rail.removeEventListener("click", click, true);
      rail.removeEventListener("wheel", wheel);
    };
  }, [ref]);
}
