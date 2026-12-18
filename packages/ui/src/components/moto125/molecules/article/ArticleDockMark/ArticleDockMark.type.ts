import type * as React from "react";

/** Props for {@link ArticleDockMark}. */
export type ArticleDockMarkProps = {
  /** Accessible / fallback label when there is no image. */
  label: string;
  imageUrl?: string | null;
  imageAlt?: string;
  /**
   * `brand` = logo box; `icon` = compact control (YouTube).
   * @default "brand"
   */
  variant?: "brand" | "icon";
  /** Vector / icon content (e.g. YouTube) instead of a raster logo. */
  children?: React.ReactNode;
};
