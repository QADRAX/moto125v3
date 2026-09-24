import type * as React from "react";

export type MediaThumbSize = "sm" | "md" | "lg";

export type MediaThumbOwnProps = {
  src?: string | null;
  alt: string;
  size?: MediaThumbSize;
  rounded?: boolean;
  loading?: "lazy" | "eager";
  className?: string;
};

export type MediaThumbProps = MediaThumbOwnProps;
