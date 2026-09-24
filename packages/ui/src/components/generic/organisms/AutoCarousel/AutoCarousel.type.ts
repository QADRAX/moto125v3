import type { ReactNode } from "react";

export type AutoCarouselProps = {
  children: ReactNode[] | ReactNode;
  intervalMs?: number;
  pauseOnHover?: boolean;
  pauseOnTouchDrag?: boolean;
  snap?: boolean;
  ariaLabel?: string;
  className?: string;
};
