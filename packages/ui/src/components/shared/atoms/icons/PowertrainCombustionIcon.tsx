import type { IconProps } from "./Icon.type.js";

/** Combustion engine (piston) silhouette. */
export function PowertrainCombustionIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M7 9.5V7a1 1 0 011-1h2.5V4.5a1.5 1.5 0 013 0V6H16a1 1 0 011 1v2.5h1.5a1 1 0 011 1V14a3 3 0 01-3 3h-.5v1.5a1 1 0 01-1 1h-5a1 1 0 01-1-1V17H7a3 3 0 01-3-3v-2.5a1 1 0 011-1H7z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}
