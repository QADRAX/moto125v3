import type * as React from "react";
import type { NavVariantProps } from "./Nav.variants.js";

export type NavOwnProps = {
  children: React.ReactNode;
  variant?: NavVariantProps["variant"];
  className?: string;
  "aria-label"?: string;
};

export type NavProps = NavOwnProps;
