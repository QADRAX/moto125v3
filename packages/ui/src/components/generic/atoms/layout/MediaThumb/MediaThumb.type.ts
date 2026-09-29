import type * as React from "react";

export type MediaThumbSize = "sm" | "md" | "lg";

/** `photo` = square cover (moto); `cover` = landscape cover (article); `logo` = contain PNG. */
export type MediaThumbVariant = "photo" | "logo" | "cover";

export type MediaThumbOwnProps = {
  src?: string | null;
  alt: string;
  size?: MediaThumbSize;
  variant?: MediaThumbVariant;
  rounded?: boolean;
  loading?: "lazy" | "eager";
  className?: string;
};

export type MediaThumbProps = MediaThumbOwnProps;
