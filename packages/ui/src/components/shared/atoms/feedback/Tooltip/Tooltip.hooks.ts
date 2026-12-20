import * as React from "react";
import { bubblePosition } from "./Tooltip.utils.js";

/**
 * Open with the mouse over, with keyboard focus or with a tap, which also
 * closes it. Scrolling, Escape and a tap elsewhere close it too.
 */
export function useTooltip() {
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  /** Set while a finger is down: whether it was open before. */
  const touched = React.useRef<{ wasOpen: boolean } | null>(null);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    const onPress = (event: PointerEvent) =>
      !triggerRef.current?.contains(event.target as Node) && close();
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  /** Runs once the bubble is in the page, before it is painted. */
  const bubbleRef = React.useCallback((bubble: HTMLElement | null) => {
    if (!bubble || !triggerRef.current) return;
    const { top, left } = bubblePosition(
      triggerRef.current.getBoundingClientRect(),
      bubble.getBoundingClientRect(),
      document.documentElement.clientWidth,
    );
    bubble.style.top = `${top}px`;
    bubble.style.left = `${left}px`;
  }, []);

  return {
    open,
    bubbleRef,
    triggerProps: {
      ref: triggerRef,
      onPointerDown: (event: React.PointerEvent) => {
        touched.current =
          event.pointerType === "touch" ? { wasOpen: open } : null;
      },
      onPointerEnter: (event: React.PointerEvent) => {
        if (event.pointerType !== "touch") setOpen(true);
      },
      onPointerLeave: (event: React.PointerEvent) => {
        if (event.pointerType !== "touch") setOpen(false);
      },
      onClick: () => {
        setOpen(!touched.current?.wasOpen);
        touched.current = null;
      },
      onFocus: (event: React.FocusEvent) => {
        if (event.target.matches(":focus-visible")) setOpen(true);
      },
      onBlur: () => setOpen(false),
    },
  };
}
