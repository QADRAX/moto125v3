import type { CSSProperties } from "react";

/** The photo on display keeps full strength and an accent outline. */
export function thumbStyle(selected: boolean): CSSProperties {
  return {
    flexShrink: 0,
    borderRadius: 6,
    outline: selected ? "2px solid var(--color-primary)" : undefined,
    outlineOffset: 1,
  };
}
