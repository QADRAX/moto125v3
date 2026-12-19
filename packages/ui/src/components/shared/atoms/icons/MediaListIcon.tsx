import * as React from "react";
import { cn } from "../../../../utils/cn.js";
import type { IconProps } from "./Icon.type.js";

/** Rows with a thumbnail — list view of media content. */
export function MediaListIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn()}
      {...props}
    >
      <path
        d="M4 4h6v6H4zM4 14h6v6H4zM14 7h6M14 17h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
