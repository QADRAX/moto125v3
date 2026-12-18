import type { IconProps } from "./Icon.type.js";

/** Electric motor / bolt mark. */
export function PowertrainElectricIcon({ size = 20, ...props }: IconProps) {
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
        d="M13.2 3.5L6.8 13.2h4.3L10.5 20.5l6.8-10.2h-4.4L13.2 3.5z"
        fill="currentColor"
      />
    </svg>
  );
}
