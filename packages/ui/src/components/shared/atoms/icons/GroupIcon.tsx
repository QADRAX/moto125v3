import type { IconProps } from "./Icon.type.js";
import { cn } from "../../../../utils/cn.js";

/**
 * Dock grouping control — two section clusters with a left rail.
 * Distinct from {@link ListIcon} / {@link SortIcon}.
 */
export function GroupIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn()}
      {...props}
    >
      {/* Vertical rail linking groups */}
      <path
        d="M5 4v16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Group 1 */}
      <path
        d="M5 5h3M10 5h9M10 9h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Group 2 */}
      <path
        d="M5 14h3M10 14h9M10 18h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
