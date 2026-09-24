import type * as React from "react";

export type HeroBackdropProps = {
  title: string;
  imageUrl?: string | null;
  children: React.ReactNode;
};
