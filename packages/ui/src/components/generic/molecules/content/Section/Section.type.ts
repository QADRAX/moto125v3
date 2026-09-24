import type * as React from "react";
import type { SpaceScale } from "../../../../../sx/types/space.js";

export type SectionOwnProps = {
  children: React.ReactNode;
  /** Optional title rendered via SectionHeader. */
  title?: React.ReactNode;
  /** Trailing action for SectionHeader. */
  action?: React.ReactNode;
  /** Accessible name when title is absent or not text. */
  "aria-label"?: string;
  className?: string;
  mt?: SpaceScale;
  mb?: SpaceScale;
  pt?: SpaceScale;
  pb?: SpaceScale;
  /** Sticky anchor offset for in-page nav (BrandMotoSections). */
  scrollMargin?: boolean;
};

export type SectionProps = SectionOwnProps;
