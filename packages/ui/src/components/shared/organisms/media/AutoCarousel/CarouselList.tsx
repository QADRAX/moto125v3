"use client";

import { forwardRef } from "react";
import type { PropsWithChildren } from "react";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";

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
    <Stack
      component="ul"
      ref={ref}
      role="list"
      tabIndex={0}
      direction="row"
      gap="md"
      sx={{
        overflow: "xAuto",
        pb: "sm",
        select: "none",
        cursor: draggingMouse ? "grabbing" : "grab",
      }}
      style={{
        touchAction: "pan-x pan-y",
        scrollSnapType: snapping ? "x mandatory" : "none",
      }}
      aria-roledescription="carousel"
      aria-live="polite"
    >
      {children}
    </Stack>
  );
});
