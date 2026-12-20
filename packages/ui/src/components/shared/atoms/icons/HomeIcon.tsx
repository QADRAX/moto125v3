import type { IconProps } from "./Icon.type.js";

/** House: the start page. */
export function HomeIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3 2.500 11.200h2.800V20.500h5v-6h3.400v6h5v-9.300h2.800z" />
    </svg>
  );
}
