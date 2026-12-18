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
  mt?: SpaceScale;
  mb?: SpaceScale;
  pt?: SpaceScale;
  pb?: SpaceScale;
  /**
   * Top chrome offset for in-page section jump anchors. `"dock"` also clears
   * an always-visible sticky dock under the header.
   */
  scrollMargin?: boolean | "dock";
  /** Anchor id for in-page section jump links. */
  id?: string;
  /** Marks a structural section for article outline collection. */
  "data-article-section"?: string;
};

export type SectionProps = SectionOwnProps;
