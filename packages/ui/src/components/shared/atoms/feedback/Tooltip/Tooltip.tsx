"use client";

import { Portal } from "../Portal/Portal.js";
import { useTooltip } from "./Tooltip.hooks.js";
import type { TooltipProps } from "./Tooltip.type.js";
import {
  tooltipBubbleVariants,
  tooltipTriggerVariants,
} from "./Tooltip.variants.js";

/**
 * Says what a picture means, with mouse, keyboard or finger. The bubble goes
 * in a portal, so cards and sticky bars do not cut it.
 */
export function Tooltip({ label, children }: TooltipProps) {
  const { open, bubbleRef, triggerProps } = useTooltip();
  return (
    <button
      type="button"
      aria-label={label}
      className={tooltipTriggerVariants()}
      {...triggerProps}
    >
      <span aria-hidden="true" className="inline-flex">
        {children}
      </span>
      {open ? (
        <Portal>
          <span
            ref={bubbleRef}
            role="tooltip"
            className={tooltipBubbleVariants()}
          >
            {label}
          </span>
        </Portal>
      ) : null}
    </button>
  );
}
