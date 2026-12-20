import type { IconProps } from "./Icon.type.js";
import { SPEC_ICON_PATHS, type SpecIconName } from "./specIcon.constants.js";

/** Line icon for a vehicle figure (power, weight, tank…). */
export function SpecIcon({
  name,
  size = 24,
  ...props
}: IconProps & { name: SpecIconName }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
      {...props}
    >
      <path d={SPEC_ICON_PATHS[name]} />
    </svg>
  );
}
