"use client";

import * as React from "react";
import { UI_MQ_MOTION_ATTR } from "./MqMotionGate.constants.js";

/**
 * Enables CSS transitions for media-query chrome (header layers, dock labels)
 * only after the first paint so hard reload lands on the correct breakpoint
 * without a small→xl entrance animation. Resize still crossfades.
 */
export function MqMotionGate() {
  React.useEffect(() => {
    const root = document.documentElement;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        root.setAttribute(UI_MQ_MOTION_ATTR, "");
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
      root.removeAttribute(UI_MQ_MOTION_ATTR);
    };
  }, []);

  return null;
}
