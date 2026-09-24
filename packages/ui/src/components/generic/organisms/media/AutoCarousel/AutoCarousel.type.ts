import type { ReactNode } from "react";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { AutoCarouselSlotMap } from "./AutoCarousel.styles.js";

/**
 * Props for {@link AutoCarousel}: horizontal carousel with auto-rotation and mouse drag.
 */
export type AutoCarouselOwnProps = {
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

export type AutoCarouselProps = AutoCarouselOwnProps &
  CreateSlotsAndSlotProps<AutoCarouselSlotMap>;
