import type * as React from "react";

export type MediaThumbSize = "xs" | "sm" | "md" | "lg" | "xl";

/** `photo` / `cover` = fill box (cover); `logo` = contain. Outer size is shared. */
export type MediaThumbVariant = "photo" | "logo" | "cover";

export type MediaThumbOwnProps = {
  src?: string | null;
  alt: string;
  /** Shared list footprint — all variants use the same outer box. Default `md`. */
  size?: MediaThumbSize;
  variant?: MediaThumbVariant;
  rounded?: boolean;
  loading?: "lazy" | "eager";
};

export type MediaThumbProps = MediaThumbOwnProps;
