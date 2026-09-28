import type * as React from "react";

/** Props for {@link CatalogCardTitleBar}: fixed hover-primary title strip. */
export type CatalogCardTitleBarOwnProps = {
  children: React.ReactNode;
  /** Optional trailing control (icon, etc.). */
  endAdornment?: React.ReactNode;
  className?: string;
};

export type CatalogCardTitleBarProps = CatalogCardTitleBarOwnProps;
