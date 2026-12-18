"use client";

import type * as React from "react";
import { Fade } from "../../../atoms/layout/Fade/Fade.js";
import { useAllowTransitionsAfterMount } from "../../../../../hooks/useAllowTransitionsAfterMount.js";
import { DOCK_MOTION_EASE, DOCK_MOTION_MS } from "../dockChrome.constants.js";

/**
 * Enter fade for route `template.tsx` children (remounts each navigation).
 * Becomes visible after the first paint so the transition actually runs.
 */
export function PageFade({ children }: { children: React.ReactNode }) {
  const ready = useAllowTransitionsAfterMount();

  return (
    <Fade visible={ready} durationMs={DOCK_MOTION_MS} easing={DOCK_MOTION_EASE}>
      {children}
    </Fade>
  );
}
