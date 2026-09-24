import * as React from "react";
import { Box } from "../../layout/Box/Box.js";
import type { CardOverlayProps } from "./CardOverlay.type.js";

/** Gradient scrim layer over card media for legible titles. */
export function CardOverlay({
  gradient,
  hover = false,
  className,
}: CardOverlayProps) {
  return (
    <Box
      aria-hidden
      className={className}
      sx={{
        absoluteFill: true,
        pointerEvents: "none",
        opacity: hover ? "hoverReveal" : "soft",
      }}
      style={gradient ? { background: gradient } : undefined}
    />
  );
}
