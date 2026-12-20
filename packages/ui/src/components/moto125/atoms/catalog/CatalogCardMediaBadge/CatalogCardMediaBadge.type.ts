import type * as React from "react";

/** Props for a compact overlay label on catalog card media (price, etc.). */
export type CatalogCardMediaBadgeOwnProps = {
  children: React.ReactNode;
  /** Place on the media; `price` is larger, at the top left. */
  placement?: "topLeft" | "topRight" | "price";
};

export type CatalogCardMediaBadgeProps = CatalogCardMediaBadgeOwnProps;
