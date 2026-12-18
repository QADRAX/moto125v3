import type * as React from "react";

export type CatalogFilterBarHiddenForm = {
  /** GET form action (current listing path). */
  action: string;
  /** Serialized query; empty values are skipped. */
  fields: Record<string, string | undefined>;
};

export type CatalogFilterBarDiscontinuedToggle = {
  checked: boolean;
  onToggle: () => void;
};

/**
 * Shared shell for catalog filter bars. Each bar passes its facet submenus as
 * `children`; the shell owns the panel, hidden GET form, discontinued toggle,
 * clear action and result summary.
 */
export type CatalogFilterBarProps = {
  /** Facet `MenuSubmenu`s, in display order. */
  children?: React.ReactNode;
  /** Inline inside a dock / drawer instead of a sticky menu. */
  embedded?: boolean;
  /** No-JS fallback form (URL mode only). */
  hiddenForm?: CatalogFilterBarHiddenForm;
  /** "Mostrar descatalogadas" option, rendered before the facets. */
  discontinuedToggle?: CatalogFilterBarDiscontinuedToggle;
  /** Clear action; pass only when some filter is active. */
  onClear?: () => void;
  /** Result summary line; hidden when embedded. */
  summary?: string;
};
