import type * as React from "react";

export type CatalogFilterShellOwnProps = {
  children: React.ReactNode;
  /** Skip elevated sticky chrome (used inside CatalogBrowseLayout). */
  embedded?: boolean;
  stickyTop?: string;
  "aria-label"?: string;
};

export type CatalogFilterShellProps = CatalogFilterShellOwnProps;
