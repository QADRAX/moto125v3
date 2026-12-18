import type { Components } from "react-markdown";

/**
 * Merges a partial override map onto a base `react-markdown` components map.
 * Later keys win; use for domain-specific tag renderers (e.g. article images).
 */
export function createMarkdownComponents(
  base: Components,
  overrides?: Partial<Components>,
): Components {
  if (!overrides) return base;
  return { ...base, ...overrides };
}
