import type * as React from "react";

/** Props for a compact overlay label on catalog card media (price, etc.). */
export type CatalogCardMediaBadgeOwnProps = {
  children: React.ReactNode;
  /** Corner placement on the media. */
  placement?: "topLeft" | "topRight";
  className?: string;
};

export type CatalogCardMediaBadgeProps = CatalogCardMediaBadgeOwnProps;
