import * as React from "react";
import { cn } from "../../../../utils/cn.js";
import type { IconProps } from "./Icon.type.js";

/**
 * Table-of-contents / outline icon: bullet rows with stepped line lengths.
 * Distinct from {@link MenuIcon} (hamburger) and {@link ListIcon} (equal rows).
 */
export function OutlineIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn()}
      {...props}
    >
      <circle cx="5" cy="6" r="1.5" fill="currentColor" />
      <path
        d="M10 6h10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="5" cy="12" r="1.5" fill="currentColor" />
      <path
        d="M10 12h7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="5" cy="18" r="1.5" fill="currentColor" />
      <path
        d="M10 18h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
