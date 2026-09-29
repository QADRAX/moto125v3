import * as React from "react";
import { cn } from "../../../../utils/cn.js";
import type { IconProps } from "./Icon.type.js";

/** Four-column grid density icon. */
export function Grid4Icon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn(className)}
      {...props}
    >
      <path
        d="M3 4h3.5v16H3V4zm5 0h3.5v16H8V4zm5 0H16.5v16H13V4zm5 0H21v16h-3V4z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
