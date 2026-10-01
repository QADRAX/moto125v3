import type { IconProps } from "./Icon.type.js";
import { cn } from "../../../../utils/cn.js";

/** Group-by-type — two clusters separated by a gap. */
export function GroupTypeIcon({ size = 18, ...props }: IconProps) {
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
        d="M4 5h16M4 9h12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M4 15h16M4 19h12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
