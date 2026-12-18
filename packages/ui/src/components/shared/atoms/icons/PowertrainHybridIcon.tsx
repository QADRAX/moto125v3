import type { IconProps } from "./Icon.type.js";

/** Hybrid: leaf + bolt combo. */
export function PowertrainHybridIcon({ size = 20, ...props }: IconProps) {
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
        d="M5.5 16.5c0-4.5 3.2-8.2 7.8-9.5 0 4.8-2.8 9-7.8 9.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M12.8 7.2c3.8.8 6.7 4 6.7 7.8 0 .5 0 1-.1 1.5-3.5-.8-6.2-3.6-6.6-9.3z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 11.2l-3.2 4.8h2.1L11.8 19l3.4-5.2h-2.2l.5-2.6z"
        fill="currentColor"
      />
    </svg>
  );
}
