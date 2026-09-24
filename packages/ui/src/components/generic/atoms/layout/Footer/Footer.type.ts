import type * as React from "react";
import type { SpaceScale } from "../../../../../sx/types/space.js";
import type { FooterVariantProps } from "./Footer.variants.js";

export type FooterOwnProps = {
  children: React.ReactNode;
  /** Visual preset for footer chrome. */
  variant?: FooterVariantProps["variant"];
  className?: string;
  mt?: SpaceScale;
  mb?: SpaceScale;
  pt?: SpaceScale;
  pb?: SpaceScale;
};

export type FooterProps = FooterOwnProps;
