/** Room kept to the trigger and to the sides of the window, in px. */
const GAP = 6;
const MARGIN = 8;

type Box = Pick<DOMRect, "top" | "bottom" | "left" | "width">;

/** Over the trigger and centered, without leaving the window. */
export function bubblePosition(
  trigger: Box,
  bubble: { width: number; height: number },
  windowWidth: number,
): { top: number; left: number } {
  const over = trigger.top - GAP - bubble.height;
  const centered = trigger.left + (trigger.width - bubble.width) / 2;
  return {
    top: over >= MARGIN ? over : trigger.bottom + GAP,
    left: Math.max(
      MARGIN,
      Math.min(centered, windowWidth - MARGIN - bubble.width),
    ),
  };
}
