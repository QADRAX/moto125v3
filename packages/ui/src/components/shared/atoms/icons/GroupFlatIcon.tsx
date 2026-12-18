import type { IconProps } from "./Icon.type.js";
import { cn } from "../../../../utils/cn.js";

/** Flat / ungrouped list — single continuous stack (no section breaks). */
export function GroupFlatIcon({ size = 18, ...props }: IconProps) {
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
        d="M4 6h16M4 10h16M4 14h16M4 18h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
