import type * as React from "react";
import type { AppHeaderVariantProps } from "./AppHeader.variants.js";

export type AppHeaderOwnProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  sticky?: AppHeaderVariantProps["sticky"];
};

export type AppHeaderProps = AppHeaderOwnProps;
