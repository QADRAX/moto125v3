import * as React from "react";
import { cn } from "../../../../utils/cn.js";
import type { IconProps } from "./Icon.type.js";

export type SortIconProps = IconProps & {
  /** Emphasize ascending / descending when a directional sort is active. */
  direction?: "asc" | "desc" | "neutral";
};

/** Sort control icon — list bars + up/down arrows. */
export function SortIcon({
  size = 18,
  className,
  direction = "neutral",
  ...props
}: SortIconProps) {
  const upOpacity =
    direction === "desc" ? 0.28 : direction === "asc" ? 1 : 0.85;
  const downOpacity =
    direction === "asc" ? 0.28 : direction === "desc" ? 1 : 0.85;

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
        d="M3 6h8M3 12h6M3 18h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M17 4v7M14.5 7.5 17 5l2.5 2.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity={upOpacity}
      />
      <path
        d="M17 13v7M14.5 16.5 17 19l2.5-2.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity={downOpacity}
      />
    </svg>
  );
}
