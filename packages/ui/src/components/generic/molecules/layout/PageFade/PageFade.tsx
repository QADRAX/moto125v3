"use client";

import * as React from "react";
import {
  DOCK_MOTION_EASE,
  DOCK_MOTION_MS,
} from "../dockChrome.constants.js";

/**
 * Enter fade for route `template.tsx` children (remounts each navigation).
 */
export function PageFade({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setReady(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, []);

  return (
    <div
      data-page-fade=""
      data-state={ready ? "open" : "closed"}
      style={{
        opacity: ready ? 1 : 0,
        transition: `opacity ${DOCK_MOTION_MS}ms ${DOCK_MOTION_EASE}`,
      }}
    >
      {children}
    </div>
  );
}
