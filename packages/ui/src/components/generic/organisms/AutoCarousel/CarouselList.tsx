"use client";

import { forwardRef } from "react";
import type { PropsWithChildren } from "react";
import { Box } from "../../atoms/Box/Box.js";

/**
 * Presentational list wrapper for the carousel.
 */
export const CarouselList = forwardRef<
  HTMLUListElement,
  PropsWithChildren<{
    snapping: boolean;
    draggingMouse: boolean;
  }>
>(function CarouselList({ children, snapping, draggingMouse }, ref) {
  return (
    <Box
      component="ul"
      ref={ref}
      role="list"
      tabIndex={0}
      variant="carouselList"
      sx={{ cursor: draggingMouse ? "grabbing" : "grab" }}
      style={{
        touchAction: "pan-x",
        scrollSnapType: snapping ? "x mandatory" : "none",
      }}
      aria-roledescription="carousel"
      aria-live="polite"
    >
      {children}
    </Box>
  );
});
