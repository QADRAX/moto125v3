import * as React from "react";
import { cn } from "../../../../utils/cn.js";
import type { IconProps } from "./Icon.type.js";

/** Three-column grid density icon. */
export function Grid3Icon({ size = 18, className, ...props }: IconProps) {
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
        d="M3 4h5v16H3V4zm6.5 0h5v16h-5V4zM16 4h5v16h-5V4z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
