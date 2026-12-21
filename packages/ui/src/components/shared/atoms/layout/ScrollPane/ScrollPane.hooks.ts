import * as React from "react";

import { DRAG_FROM_PX, GLIDE_MS } from "./ScrollPane.constants.js";

/** Which ends of the pane hide content, to fade them. */
export function useScrollEnds() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [more, setMore] = React.useState({ before: false, after: false });

  const measure = React.useCallback(() => {
    const pane = ref.current;
    if (!pane) return;
    const before = pane.scrollTop > 1;
    const after = pane.scrollTop + pane.clientHeight < pane.scrollHeight - 1;
    setMore((last) =>
      last.before === before && last.after === after ? last : { before, after },
    );
  }, []);

  React.useEffect(() => {
    measure();
    const pane = ref.current;
    if (!pane || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(pane);
    return () => observer.disconnect();
  }, [measure]);

  return { ref, more, measure };
}

/**
 * Moves the pane with the mouse as a finger would: drag, release with speed.
 * Touch and the wheel already scroll on their own.
 */
export function usePaneDrag(ref: React.RefObject<HTMLDivElement | null>) {
  React.useEffect(() => {
    const pane = ref.current;
    if (!pane) return;
    let press: { y: number; scroll: number } | null = null;
    let dragged = false;
    let last = { y: 0, time: 0, speed: 0 };

    const down = (event: PointerEvent) => {
      dragged = false;
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      press = { y: event.clientY, scroll: pane.scrollTop };
      last = { y: event.clientY, time: event.timeStamp, speed: 0 };
    };
    const move = (event: PointerEvent) => {
      if (!press) return;
      const travel = event.clientY - press.y;
      if (!dragged && Math.abs(travel) < DRAG_FROM_PX) return;
      dragged = true;
      event.preventDefault();
      pane.style.scrollBehavior = "auto";
      pane.scrollTop = press.scroll - travel;
      const elapsed = event.timeStamp - last.time;
      if (elapsed > 0)
        last = {
          y: event.clientY,
          time: event.timeStamp,
          speed: (event.clientY - last.y) / elapsed,
        };
    };
    const up = (event: PointerEvent) => {
      if (!press) return;
      press = null;
      pane.style.scrollBehavior = "";
      const resting = event.timeStamp - last.time > 80;
      if (dragged && !resting) pane.scrollTop -= last.speed * GLIDE_MS;
    };
    // The release of a drag does not follow the link under it.
    const click = (event: MouseEvent) => {
      if (!dragged) return;
      dragged = false;
      event.preventDefault();
      event.stopPropagation();
    };
    // Links and pictures would start a native drag instead.
    const dragstart = (event: DragEvent) => event.preventDefault();

    pane.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    pane.addEventListener("click", click, true);
    pane.addEventListener("dragstart", dragstart);
    return () => {
      pane.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      pane.removeEventListener("click", click, true);
      pane.removeEventListener("dragstart", dragstart);
    };
  }, [ref]);
}
