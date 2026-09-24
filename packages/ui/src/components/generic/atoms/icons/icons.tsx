import * as React from "react";
import { cn } from "../../../../utils/cn.js";

type IconProps = React.SVGProps<SVGSVGElement> & {
  size?: number;
  /** Rotates on parent `group/dropdown` hover/focus. */
  variant?: "default" | "navDropdown";
};

export function MenuIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function CloseIcon({ size = 20, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("mx-auto", className)}
      {...props}
    >
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function SearchIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M11 4a7 7 0 015.657 11.313l3.515 3.515a1 1 0 01-1.414 1.414l-3.515-3.515A7 7 0 1111 4zm0 2a5 5 0 100 10 5 5 0 000-10z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ChevronDownIcon({
  size = 16,
  variant = "default",
  className,
  ...props
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={cn(
        variant === "navDropdown" &&
          "shrink-0 transition-transform group-hover/dropdown:rotate-180 group-focus-within/dropdown:rotate-180",
        className,
      )}
      {...props}
    >
      <path
        d="M5.5 7.5l4.5 4 4.5-4"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
