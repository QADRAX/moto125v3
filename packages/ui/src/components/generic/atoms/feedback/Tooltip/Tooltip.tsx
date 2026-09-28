"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { Portal } from "../Portal/Portal.js";
import { tooltipBubbleVariants } from "./Tooltip.variants.js";
import type { TooltipProps } from "./Tooltip.type.js";

/**
 * Hover tooltip rendered in a portal so it escapes overflow clipping
 * (cards, grids, sticky chrome).
 */
export function Tooltip({ label, children, className }: TooltipProps) {
  const triggerRef = React.useRef<HTMLSpanElement>(null);
  const [open, setOpen] = React.useState(false);
  const [coords, setCoords] = React.useState({ top: 0, left: 0 });

  const show = React.useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCoords({ top: rect.top, left: rect.left + rect.width / 2 });
    setOpen(true);
  }, []);

  const hide = React.useCallback(() => setOpen(false), []);

  React.useEffect(() => {
    if (!open) return;
    const onScroll = () => hide();
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, [open, hide]);

  return (
    <span
      ref={triggerRef}
      className={cn("inline-flex", className)}
      onMouseEnter={show}
      onMouseLeave={hide}
    >
      {children}
      {open ? (
        <Portal>
          <span
            role="tooltip"
            className={tooltipBubbleVariants()}
            style={{
              position: "fixed",
              top: coords.top,
              left: coords.left,
              transform: "translate(-50%, calc(-100% - 6px))",
            }}
          >
            {label}
          </span>
        </Portal>
      ) : null}
    </span>
  );
}
