import * as React from "react";
import type { IconProps } from "./Icon.type.js";

/** Magnifying-glass search icon. */
export function SearchIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M11 4a7 7 0 015.657 11.313l3.515 3.515a1 1 0 01-1.414 1.414l-3.515-3.515A7 7 0 1111 4zm0 2a5 5 0 100 10 5 5 0 000-10z"
        fill="currentColor"
      />
    </svg>
  );
}
