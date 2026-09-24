import type { ReactNode } from "react";

/**
 * Props for {@link AutoCarousel}: horizontal carousel with auto-rotation and mouse drag.
 */
export type AutoCarouselProps = {
  /** Slide nodes (one per `<li>`). */
  children: ReactNode[] | ReactNode;
  intervalMs?: number;
  pauseOnHover?: boolean;
  pauseOnTouchDrag?: boolean;
  snap?: boolean;
  /** Accessible name for the carousel region. */
  ariaLabel?: string;
  className?: string;
};
